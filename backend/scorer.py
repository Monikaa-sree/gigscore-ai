import pdfplumber
import pandas as pd
import numpy as np
import re
from datetime import datetime

INCOME_KEYWORDS = [
    "received", "credit", "zomato", "swiggy", "ola", "uber",
    "payment received", "money received", "refund", "cashback",
    "salary", "freelance", "earnings", "payout", "transfer received",
    "inward", "credited", "deposited", "cr"
]

EXPENSE_KEYWORDS = [
    "paid", "debit", "payment", "transfer to", "sent",
    "petrol", "grocery", "rent", "electricity", "mobile",
    "recharge", "school", "medical", "pharmacy", "food",
    "shopping", "outward", "debited", "withdrawn", "dr"
]


def classify_transaction(description: str, amount: float) -> str:
    desc = description.lower()
    for kw in INCOME_KEYWORDS:
        if kw in desc:
            return "CREDIT"
    for kw in EXPENSE_KEYWORDS:
        if kw in desc:
            return "DEBIT"
    return "CREDIT" if amount > 0 else "DEBIT"


def extract_amount(text: str) -> float:
    text = str(text).replace(",", "").replace("Rs.", "").replace("INR", "").replace("₹", "").strip()
    text = re.sub(r"[^\d.]", "", text)
    try:
        val = float(text)
        return val if val < 10000000 else 0.0
    except:
        return 0.0


def parse_date(date_str: str) -> str:
    date_str = str(date_str).strip()
    formats = [
        "%d %b %Y", "%d-%b-%Y", "%d/%m/%Y", "%d-%m-%Y",
        "%d %B %Y", "%d/%m/%y", "%d-%m-%y", "%d %b %y",
        "%d-%b-%y", "%Y-%m-%d", "%d.%m.%Y"
    ]
    for fmt in formats:
        try:
            dt = datetime.strptime(date_str, fmt)
            return dt.strftime("%b %Y")
        except:
            continue
    # Try regex for partial date
    m = re.search(r"(\d{1,2})\s*(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s*(\d{2,4})", date_str, re.IGNORECASE)
    if m:
        try:
            dt = datetime.strptime(f"{m.group(1)} {m.group(2)[:3]} {m.group(3)}", "%d %b %Y" if len(m.group(3)) == 4 else "%d %b %y")
            return dt.strftime("%b %Y")
        except:
            pass
    return "Unknown"


def process_pdf(file_path: str) -> list:
    transactions = []

    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            tables = page.extract_tables()
            if tables:
                for table in tables:
                    for row in table:
                        if not row or len(row) < 2:
                            continue
                        row = [str(c).strip() if c else "" for c in row]
                        first = row[0].lower()
                        if any(h in first for h in ["date", "sl", "no.", "sr.", "#", "txn"]):
                            continue
                        if not row[0] or len(row[0]) < 2:
                            continue

                        date_str = row[0]
                        description = row[1] if len(row) > 1 else ""
                        txn_type = ""
                        amount = 0.0

                        # Find amount from columns
                        for cell in row[2:]:
                            amt = extract_amount(cell)
                            if amt > 0:
                                amount = amt
                                break

                        # Find type
                        for cell in row:
                            cell_l = cell.lower().strip()
                            if cell_l in ["credit", "cr", "credited"]:
                                txn_type = "CREDIT"
                                break
                            elif cell_l in ["debit", "dr", "debited"]:
                                txn_type = "DEBIT"
                                break

                        if not txn_type:
                            txn_type = classify_transaction(description, amount)

                        if amount > 0 and description and len(description) > 2:
                            transactions.append({
                                "date": date_str,
                                "description": description,
                                "amount": amount,
                                "type": txn_type
                            })
            else:
                text = page.extract_text()
                if not text:
                    continue
                lines = text.split("\n")
                for line in lines:
                    if len(line.strip()) < 5:
                        continue
                    amounts = re.findall(r"\d{1,3}(?:,\d{3})*(?:\.\d{2})?", line)
                    if not amounts:
                        continue
                    amount = extract_amount(amounts[-1])
                    if amount < 10 or amount > 10000000:
                        continue

                    # Skip total/header lines
                    skip_words = ["total", "balance", "opening", "closing", "statement", "account"]
                    if any(w in line.lower() for w in skip_words):
                        continue

                    txn_type = classify_transaction(line, amount)
                    date_match = re.search(
                        r"\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}|\d{1,2}\s+\w{3,9}\s+\d{4}", line
                    )
                    date_str = date_match.group() if date_match else ""

                    transactions.append({
                        "date": date_str,
                        "description": line[:100],
                        "amount": amount,
                        "type": txn_type
                    })

    return transactions


def get_monthly_summary(transactions: list) -> dict:
    monthly = {}
    for txn in transactions:
        month_key = parse_date(txn.get("date", ""))
        if month_key not in monthly:
            monthly[month_key] = {"income": 0.0, "expense": 0.0, "txn_count": 0}
        if txn["type"] == "CREDIT":
            monthly[month_key]["income"] += txn["amount"]
        else:
            monthly[month_key]["expense"] += txn["amount"]
        monthly[month_key]["txn_count"] += 1

    # Remove Unknown if real months exist
    real = {k: v for k, v in monthly.items() if k != "Unknown"}
    return real if real else monthly


def calculate_gigscore(transactions: list) -> dict:
    monthly = get_monthly_summary(transactions)

    # Sort months chronologically
    def month_sort_key(m):
        try:
            return datetime.strptime(m, "%b %Y")
        except:
            return datetime.min

    sorted_months = sorted(monthly.keys(), key=month_sort_key)
    incomes = [monthly[m]["income"] for m in sorted_months]
    expenses = [monthly[m]["expense"] for m in sorted_months]
    txn_counts = [monthly[m]["txn_count"] for m in sorted_months]

    if not incomes:
        incomes = [0]
        expenses = [0]
        txn_counts = [0]

    # ─── FACTOR 1: INCOME REGULARITY (30%) ─────────────────────
    mean_income = np.mean(incomes) if incomes else 1
    std_income = np.std(incomes) if len(incomes) > 1 else 0
    cv = std_income / mean_income if mean_income > 0 else 1
    regularity_score = max(0, min(100, (1 - min(cv, 1)) * 100))

    # ─── FACTOR 2: AVERAGE MONTHLY INCOME (25%) ─────────────────
    avg_income = np.mean(incomes)
    if avg_income >= 40000:
        income_score = 100
    elif avg_income >= 30000:
        income_score = 90
    elif avg_income >= 20000:
        income_score = 75
    elif avg_income >= 15000:
        income_score = 60
    elif avg_income >= 10000:
        income_score = 45
    else:
        income_score = max(10, (avg_income / 10000) * 45)

    # ─── FACTOR 3: EXPENSE RATIO (20%) ──────────────────────────
    total_income = sum(incomes)
    total_expense = sum(expenses)
    expense_ratio = total_expense / total_income if total_income > 0 else 0.5
    if expense_ratio <= 0.50:
        expense_score = 100
    elif expense_ratio <= 0.60:
        expense_score = 85
    elif expense_ratio <= 0.70:
        expense_score = 70
    elif expense_ratio <= 0.80:
        expense_score = 50
    elif expense_ratio <= 0.90:
        expense_score = 30
    else:
        expense_score = 10

    # ─── FACTOR 4: INCOME GROWTH TREND (15%) ────────────────────
    if len(incomes) >= 2:
        x = np.arange(len(incomes))
        slope = np.polyfit(x, incomes, 1)[0]
        if slope > 1000:
            trend_score = 100
        elif slope > 500:
            trend_score = 90
        elif slope > 100:
            trend_score = 80
        elif slope > 0:
            trend_score = 65
        elif slope > -200:
            trend_score = 45
        elif slope > -500:
            trend_score = 30
        else:
            trend_score = 15
    else:
        trend_score = 60

    # ─── FACTOR 5: TRANSACTION VOLUME (10%) ─────────────────────
    avg_txns = np.mean(txn_counts)
    if avg_txns >= 20:
        volume_score = 100
    elif avg_txns >= 15:
        volume_score = 85
    elif avg_txns >= 10:
        volume_score = 65
    elif avg_txns >= 5:
        volume_score = 45
    else:
        volume_score = 25

    # ─── FINAL GIGSCORE ─────────────────────────────────────────
    raw_score = (
        regularity_score * 0.30 +
        income_score     * 0.25 +
        expense_score    * 0.20 +
        trend_score      * 0.15 +
        volume_score     * 0.10
    )

    gigscore = int(300 + (raw_score / 100) * 550)
    gigscore = max(300, min(850, gigscore))

    # ─── BAND & LOAN ─────────────────────────────────────────────
    if gigscore >= 750:
        band, band_color = "EXCELLENT", "#00ccff"
        loan_eligibility, interest_rate, loan_amount = "Rs. 2,00,000", "11%", 200000
    elif gigscore >= 700:
        band, band_color = "GOOD", "#00cc66"
        loan_eligibility, interest_rate, loan_amount = "Rs. 1,00,000", "13%", 100000
    elif gigscore >= 600:
        band, band_color = "AVERAGE", "#c9a84c"
        loan_eligibility, interest_rate, loan_amount = "Rs. 50,000", "16%", 50000
    elif gigscore >= 500:
        band, band_color = "FAIR", "#ff8c42"
        loan_eligibility, interest_rate, loan_amount = "Rs. 20,000", "20%", 20000
    else:
        band, band_color = "POOR", "#ff4444"
        loan_eligibility, interest_rate, loan_amount = "Not Eligible", "N/A", 0

    # ─── COACHING TIPS ──────────────────────────────────────────
    tips = []
    if expense_ratio > 0.70:
        save = int((expense_ratio - 0.60) * avg_income)
        tips.append(f"You are overspending. Reduce monthly expenses by Rs.{save:,} to improve your score by 15-20 points.")
    if regularity_score < 60:
        tips.append("Inconsistent income detected. Try to earn every week to boost your regularity score.")
    if trend_score < 50:
        tips.append("Your income is declining. Increase active delivery hours to reverse this trend.")
    if avg_income < 20000:
        tips.append("Take more gig orders to increase your average monthly income above Rs.20,000.")
    next_loan = int(loan_amount * 1.5) if loan_amount > 0 else 30000
    tips.append(f"Maintain your current income for 2 more months to unlock a loan of up to Rs.{next_loan:,}.")
    if gigscore >= 600:
        tips.append("You qualify for a Verified Gig Earner Trust Badge — usable across partner NBFCs.")

    # ─── NAME DETECTION ─────────────────────────────────────────
    name = "Gig Worker"
    for txn in transactions[:10]:
        desc = txn.get("description", "")
        nm = re.search(r"(?:Account Holder|Name|Holder)\s*[:\-]\s*([A-Za-z\s]{4,30})", desc, re.I)
        if nm:
            name = nm.group(1).strip()
            break

    monthly_dict = {m: monthly[m] for m in sorted_months}

    return {
        "name": name,
        "gigscore": gigscore,
        "band": band,
        "band_color": band_color,
        "loan_eligibility": loan_eligibility,
        "loan_amount": loan_amount,
        "interest_rate": interest_rate,
        "monthly_summary": monthly_dict,
        "avg_income": round(float(avg_income), 2),
        "total_income": round(float(total_income), 2),
        "total_expense": round(float(total_expense), 2),
        "expense_ratio": round(float(expense_ratio * 100), 1),
        "factors": {
            "regularity": round(float(regularity_score), 1),
            "income": round(float(income_score), 1),
            "expense": round(float(expense_score), 1),
            "trend": round(float(trend_score), 1),
            "volume": round(float(volume_score), 1)
        },
        "tips": tips
    }
