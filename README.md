# 💸 GigScore AI
### Alternative Credit Scoring for India's Gig Workers
> Turning UPI History into Financial Identity — In 60 Seconds

---

## 🎯 The Problem

India has 450 million gig workers — Zomato delivery agents, 
Ola drivers, Swiggy riders, and freelancers — who earn 
₹18,000 to ₹40,000 every month through UPI payments. 

Despite earning consistently, every bank rejects them because 
India's CIBIL scoring system only works for salaried employees 
with salary slips and ITR filings. Gig workers have neither.

Forced out of the formal system, they borrow from moneylenders 
at 30–40% interest — a ₹60,000 loan becomes ₹1,20,000 repayment 
— trapping entire families in debt for years.

---

## ✅ The Solution

GigScore AI converts a gig worker's 6-month UPI statement into 
a verified alternative credit score — giving banks the trust 
signal they need to approve a loan.

No salary slip. No ITR. No bank visit required.

---

## 👤 Real Example

**Ravi — Zomato Delivery Agent, Chennai**
- Earns ₹28,000/month consistently for 6 months
- Applied for ₹60,000 loan for his child's school fees
- Rejected by 3 banks — no CIBIL score
- Uploads PhonePe statement to GigScore AI
- GigScore generated: 718 / 850 — GOOD ✅
- Loan eligibility: ₹75,000 at 13% interest
- Result: Loan approved through registered NBFC
- Same person. Same income. Rejected before. Approved after.

---

## 🔢 How GigScore is Calculated

Score out of 850 based on 5 weighted factors:

| Factor | Weight | What it measures |
|--------|--------|-----------------|
| Income Regularity | 30% | Does income arrive every month without gaps? |
| Average Monthly Income | 25% | How much does the person earn on average? |
| Expense to Income Ratio | 20% | Are they living within their means? |
| Income Growth Trend | 15% | Is their income going up or down? |
| Transaction Volume | 10% | How many income transactions per month? |

---

## 📊 GigScore Bands

| Score | Band | Loan Eligibility | Interest Rate |
|-------|------|-----------------|---------------|
| 750–850 | ⭐ Excellent | Rs. 2,00,000 | 11% |
| 700–749 | ✅ Good | Rs. 1,00,000 | 13% |
| 600–699 | 🟡 Average | Rs. 50,000 | 16% |
| 500–599 | 🟠 Fair | Rs. 20,000 | 20% |
| 300–499 | ❌ Poor | Not Eligible | N/A |

---

## 🎬 Demo Results

Three real test cases showing different outcomes:

**Arjun (Odd Job Worker)**
- Irregular income — 2 months with zero earnings
- Expenses exceed income every month
- GigScore: 320 / 850 — POOR ❌
- Result: Not eligible for loan

**Ravi (Zomato Delivery Agent)**
- Consistent income of ₹28,000/month
- Expense ratio 57% — within limits
- GigScore: 718 / 850 — GOOD ✅
- Result: ₹75,000 approved at 13%

**Priya (Ola Driver)**
- Growing income from ₹32,000 to ₹35,000/month
- Excellent consistency over 6 months
- GigScore: 780 / 850 — EXCELLENT ⭐
- Result: ₹2,00,000 approved at 11%

---

## 🔧 Tech Stack

| Layer | Tools |
|-------|-------|
| Frontend | React.js · Tailwind CSS · Chart.js · Axios |
| Backend | Python · FastAPI · pdfplumber · Tesseract OCR |
| AI / ML | Scikit-learn · Pandas · NumPy · Linear Regression |
| Output | ReportLab PDF Generator |
| Database | Firebase · JWT Authentication |
| Deployment | Vercel (Frontend) · Render (Backend) |

---

## 🚀 How to Run

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`

---

## 🛡️ Risk Mitigation

| Risk | Solution |
|------|----------|
| Fake PDF uploads | Metadata verification detects non-genuine files |
| Income inconsistency | Score based on minimum floor not average |
| Borrower default | Credit Life Insurance at ₹50–100/month |
| Data privacy | PDF deleted after scoring — zero raw data stored |
| New gig workers | Minimum 3 months data required before scoring |

---

## 🌍 SDG Alignment

- SDG 1 — No Poverty
- SDG 8 — Decent Work and Economic Growth  
- SDG 10 — Reduced Inequalities

---

## 🏆 Built For

HackHustle 2.0 — Saveetha Engineering College
Domain: FinTech — The Economic Fortress

---

## 🔮 Future Scope

- WhatsApp-based submission for non-tech users
- Multi UPI app aggregation
- Direct NBFC API integration for instant loan disbursal
- Tamil and Hindi language support

---

*GigScore AI — Giving financial identity to every gig worker 
in India — one UPI statement at a time*


## 📸 Project Output

![Gigscore Dashboard](https://github.com/Monikaa-sree/gigscore-ai/blob/main/Dashboard.png?raw=true)

![Gigscore Value](https://github.com/Monikaa-sree/gigscore-ai/blob/main/GigScore.png?raw=true)

![Gigscore Chart](https://github.com/Monikaa-sree/gigscore-ai/blob/main/Chart.png?raw=true)

![Gigscore Uniqueness](https://github.com/Monikaa-sree/gigscore-ai/blob/main/Uniqueness.png?raw=true)
