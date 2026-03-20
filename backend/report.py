from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from datetime import datetime
import os

REPORTS_DIR = "reports"
os.makedirs(REPORTS_DIR, exist_ok=True)

GOLD  = colors.HexColor('#c9a84c')
DARK  = colors.HexColor('#1a1a1a')
WHITE = colors.white
GREEN = colors.HexColor('#00cc66')
RED   = colors.HexColor('#ff4444')
ORANGE= colors.HexColor('#ff8c42')
CYAN  = colors.HexColor('#00ccff')
GRAY  = colors.HexColor('#888888')
LIGHT = colors.HexColor('#f5f5f5')
LGRAY = colors.HexColor('#eeeeee')


def get_band_color(band):
    return {"EXCELLENT": CYAN, "GOOD": GREEN, "AVERAGE": GOLD,
            "FAIR": ORANGE, "POOR": RED}.get(band, GOLD)


def generate_report(result: dict, original_filename: str) -> str:
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    report_path = os.path.join(REPORTS_DIR, f"GigScore_Report_{ts}.pdf")

    doc = SimpleDocTemplate(report_path, pagesize=A4,
        rightMargin=15*mm, leftMargin=15*mm,
        topMargin=15*mm, bottomMargin=15*mm)

    styles = getSampleStyleSheet()
    s_title   = ParagraphStyle('t', fontSize=22, fontName='Helvetica-Bold', textColor=GOLD, alignment=TA_CENTER, spaceAfter=3)
    s_sub     = ParagraphStyle('s', fontSize=10, fontName='Helvetica', textColor=GRAY, alignment=TA_CENTER, spaceAfter=2)
    s_section = ParagraphStyle('sec', fontSize=12, fontName='Helvetica-Bold', textColor=DARK, spaceBefore=8, spaceAfter=4)
    story = []

    # HEADER
    story.append(Paragraph("GigScore AI", s_title))
    story.append(Paragraph("Alternative Credit Report for Gig Workers", s_sub))
    story.append(Paragraph(f"Generated: {datetime.now().strftime('%d %B %Y, %I:%M %p')}", s_sub))
    story.append(Spacer(1, 3*mm))
    story.append(HRFlowable(width="100%", thickness=2, color=GOLD))
    story.append(Spacer(1, 4*mm))

    # APPLICANT INFO
    total_txns = sum(v.get('txn_count', 0) for v in result.get('monthly_summary', {}).values())
    info = [
        ['Applicant Name', result.get('name','Gig Worker'), 'Report Date', datetime.now().strftime('%d %b %Y')],
        ['Statement Period', '6 Months', 'Total Transactions', str(total_txns)],
    ]
    t_info = Table(info, colWidths=[38*mm, 55*mm, 38*mm, 49*mm])
    t_info.setStyle(TableStyle([
        ('FONTNAME',(0,0),(-1,-1),'Helvetica'), ('FONTSIZE',(0,0),(-1,-1),9),
        ('FONTNAME',(0,0),(0,-1),'Helvetica-Bold'), ('FONTNAME',(2,0),(2,-1),'Helvetica-Bold'),
        ('TEXTCOLOR',(0,0),(0,-1),GRAY), ('TEXTCOLOR',(2,0),(2,-1),GRAY),
        ('BACKGROUND',(0,0),(-1,-1),LIGHT), ('GRID',(0,0),(-1,-1),0.3,LGRAY),
        ('TOPPADDING',(0,0),(-1,-1),5), ('BOTTOMPADDING',(0,0),(-1,-1),5),
    ]))
    story.append(t_info)
    story.append(Spacer(1, 5*mm))

    # SCORE BOX
    gigscore = result.get('gigscore', 0)
    band = result.get('band', 'GOOD')
    bc = get_band_color(band)
    score_data = [[f"GigScore: {gigscore} / 850", f"Band: {band}",
                   f"Loan: {result.get('loan_eligibility','N/A')}", f"Rate: {result.get('interest_rate','N/A')}"]]
    t_score = Table(score_data, colWidths=[55*mm, 38*mm, 57*mm, 30*mm])
    t_score.setStyle(TableStyle([
        ('BACKGROUND',(0,0),(-1,-1),DARK),
        ('TEXTCOLOR',(0,0),(0,0),GOLD), ('TEXTCOLOR',(1,0),(1,0),bc),
        ('TEXTCOLOR',(2,0),(2,0),GREEN), ('TEXTCOLOR',(3,0),(3,0),WHITE),
        ('FONTNAME',(0,0),(-1,-1),'Helvetica-Bold'),
        ('FONTSIZE',(0,0),(0,0),14), ('FONTSIZE',(1,0),(-1,-1),11),
        ('ALIGN',(0,0),(-1,-1),'CENTER'), ('VALIGN',(0,0),(-1,-1),'MIDDLE'),
        ('TOPPADDING',(0,0),(-1,-1),10), ('BOTTOMPADDING',(0,0),(-1,-1),10),
        ('BOX',(0,0),(-1,-1),2,GOLD),
    ]))
    story.append(t_score)
    story.append(Spacer(1, 5*mm))

    # FINANCIAL SUMMARY
    story.append(Paragraph("Financial Summary", s_section))
    avg_inc = result.get('avg_income', 0)
    exp_ratio = result.get('expense_ratio', 0)
    summary = [
        ['Metric', 'Value', 'Assessment'],
        ['Average Monthly Income', f"Rs. {avg_inc:,.0f}", 'Good' if avg_inc >= 20000 else 'Needs Improvement'],
        ['Total Income (6 Months)', f"Rs. {result.get('total_income',0):,.0f}", '—'],
        ['Total Expenses (6 Months)', f"Rs. {result.get('total_expense',0):,.0f}", '—'],
        ['Expense Ratio', f"{exp_ratio}%", 'Excellent' if exp_ratio < 60 else 'Good' if exp_ratio < 70 else 'High'],
    ]
    t_sum = Table(summary, colWidths=[70*mm, 55*mm, 55*mm])
    t_sum.setStyle(TableStyle([
        ('BACKGROUND',(0,0),(-1,0),DARK), ('TEXTCOLOR',(0,0),(-1,0),WHITE),
        ('FONTNAME',(0,0),(-1,0),'Helvetica-Bold'), ('FONTSIZE',(0,0),(-1,-1),9),
        ('ROWBACKGROUNDS',(0,1),(-1,-1),[WHITE, LIGHT]),
        ('GRID',(0,0),(-1,-1),0.3,LGRAY), ('ALIGN',(1,0),(-1,-1),'CENTER'),
        ('TOPPADDING',(0,0),(-1,-1),5), ('BOTTOMPADDING',(0,0),(-1,-1),5),
    ]))
    story.append(t_sum)
    story.append(Spacer(1, 5*mm))

    # MONTHLY BREAKDOWN
    story.append(Paragraph("Monthly Income Breakdown", s_section))
    monthly = result.get('monthly_summary', {})
    mrows = [['Month', 'Income (Rs.)', 'Expense (Rs.)', 'Net (Rs.)', 'Transactions']]
    for month, data in monthly.items():
        if month == 'Unknown': continue
        inc = data.get('income', 0)
        exp = data.get('expense', 0)
        mrows.append([month, f"{inc:,.0f}", f"{exp:,.0f}", f"{inc-exp:,.0f}", str(data.get('txn_count',0))])
    t_month = Table(mrows, colWidths=[35*mm, 38*mm, 38*mm, 38*mm, 31*mm])
    t_month.setStyle(TableStyle([
        ('BACKGROUND',(0,0),(-1,0),DARK), ('TEXTCOLOR',(0,0),(-1,0),WHITE),
        ('FONTNAME',(0,0),(-1,0),'Helvetica-Bold'), ('FONTSIZE',(0,0),(-1,-1),9),
        ('ROWBACKGROUNDS',(0,1),(-1,-1),[WHITE, LIGHT]),
        ('GRID',(0,0),(-1,-1),0.3,LGRAY), ('ALIGN',(1,0),(-1,-1),'CENTER'),
        ('TOPPADDING',(0,0),(-1,-1),5), ('BOTTOMPADDING',(0,0),(-1,-1),5),
    ]))
    story.append(t_month)
    story.append(Spacer(1, 5*mm))

    # FACTOR ANALYSIS
    story.append(Paragraph("GigScore Factor Analysis", s_section))
    factors = result.get('factors', {})
    factor_labels = {
        'regularity': 'Income Regularity (30%)',
        'income':     'Average Monthly Income (25%)',
        'expense':    'Expense-to-Income Ratio (20%)',
        'trend':      'Income Growth Trend (15%)',
        'volume':     'Transaction Volume (10%)'
    }
    frows = [['Factor', 'Score / 100', 'Rating']]
    for key, label in factor_labels.items():
        sc = factors.get(key, 0)
        rating = 'Excellent' if sc >= 80 else 'Good' if sc >= 60 else 'Average' if sc >= 40 else 'Needs Improvement'
        frows.append([label, f"{sc:.0f}", rating])
    t_factor = Table(frows, colWidths=[90*mm, 40*mm, 50*mm])
    t_factor.setStyle(TableStyle([
        ('BACKGROUND',(0,0),(-1,0),DARK), ('TEXTCOLOR',(0,0),(-1,0),WHITE),
        ('FONTNAME',(0,0),(-1,0),'Helvetica-Bold'), ('FONTSIZE',(0,0),(-1,-1),9),
        ('ROWBACKGROUNDS',(0,1),(-1,-1),[WHITE, LIGHT]),
        ('GRID',(0,0),(-1,-1),0.3,LGRAY), ('ALIGN',(1,0),(-1,-1),'CENTER'),
        ('TOPPADDING',(0,0),(-1,-1),5), ('BOTTOMPADDING',(0,0),(-1,-1),5),
    ]))
    story.append(t_factor)
    story.append(Spacer(1, 5*mm))

    # TIPS
    story.append(Paragraph("Financial Coaching Recommendations", s_section))
    tips = result.get('tips', [])
    tip_rows = [[f"  {i+1}.  {tip}"] for i, tip in enumerate(tips)]
    if tip_rows:
        t_tips = Table(tip_rows, colWidths=[180*mm])
        t_tips.setStyle(TableStyle([
            ('FONTNAME',(0,0),(-1,-1),'Helvetica'), ('FONTSIZE',(0,0),(-1,-1),9),
            ('TEXTCOLOR',(0,0),(-1,-1),colors.HexColor('#1a4a1a')),
            ('BACKGROUND',(0,0),(-1,-1),colors.HexColor('#f0fff0')),
            ('BOX',(0,0),(-1,-1),0.5,GREEN),
            ('TOPPADDING',(0,0),(-1,-1),5), ('BOTTOMPADDING',(0,0),(-1,-1),5),
            ('LEFTPADDING',(0,0),(-1,-1),10),
        ]))
        story.append(t_tips)
    story.append(Spacer(1, 5*mm))

    # TRUST BADGE
    if gigscore >= 600:
        badge = [["VERIFIED GIG EARNER"],
                 [f"GigScore: {gigscore}/850 — {band}"],
                 ["This worker has been verified by GigScore AI as a reliable earner"]]
        t_badge = Table(badge, colWidths=[180*mm])
        t_badge.setStyle(TableStyle([
            ('BACKGROUND',(0,0),(-1,-1),DARK),
            ('TEXTCOLOR',(0,0),(0,0),GOLD), ('TEXTCOLOR',(0,1),(0,1),GREEN),
            ('TEXTCOLOR',(0,2),(0,2),GRAY),
            ('FONTNAME',(0,0),(0,0),'Helvetica-Bold'), ('FONTSIZE',(0,0),(0,0),14),
            ('FONTNAME',(0,1),(0,1),'Helvetica-Bold'), ('FONTSIZE',(0,1),(0,1),11),
            ('FONTNAME',(0,2),(0,2),'Helvetica'), ('FONTSIZE',(0,2),(0,2),9),
            ('ALIGN',(0,0),(-1,-1),'CENTER'),
            ('BOX',(0,0),(-1,-1),2,GOLD),
            ('TOPPADDING',(0,0),(-1,-1),7), ('BOTTOMPADDING',(0,0),(-1,-1),7),
        ]))
        story.append(t_badge)
        story.append(Spacer(1, 4*mm))

    # FOOTER
    story.append(HRFlowable(width="100%", thickness=1, color=GOLD))
    story.append(Spacer(1, 2*mm))
    story.append(Paragraph(
        "Generated by GigScore AI — Alternative Credit Scoring for India's Gig Workers | For informational purposes only.",
        ParagraphStyle('footer', fontSize=8, fontName='Helvetica', textColor=GRAY, alignment=TA_CENTER)
    ))

    doc.build(story)
    return report_path
