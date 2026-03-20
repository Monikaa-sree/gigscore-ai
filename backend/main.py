from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import uvicorn
import os
from scorer import process_pdf, calculate_gigscore
from report import generate_report

app = FastAPI(title="GigScore AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
REPORT_DIR = "reports"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(REPORT_DIR, exist_ok=True)


@app.get("/")
def root():
    return {"message": "GigScore AI API is running!"}


@app.post("/analyze")
async def analyze_statement(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files accepted")

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)

    try:
        transactions = process_pdf(file_path)

        if not transactions:
            raise HTTPException(status_code=400, detail="No transactions found in PDF")

        result = calculate_gigscore(transactions)
        report_path = generate_report(result, file.filename)

        if os.path.exists(file_path):
            os.remove(file_path)

        return {
            "success": True,
            "name": result["name"],
            "gigscore": result["gigscore"],
            "band": result["band"],
            "band_color": result["band_color"],
            "loan_eligibility": result["loan_eligibility"],
            "interest_rate": result["interest_rate"],
            "avg_income": result["avg_income"],
            "total_income": result["total_income"],
            "total_expense": result["total_expense"],
            "expense_ratio": result["expense_ratio"],
            "monthly_summary": result["monthly_summary"],
            "factors": result["factors"],
            "tips": result["tips"],
            "report_file": os.path.basename(report_path)
        }

    except HTTPException:
        raise
    except Exception as e:
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/download/{filename}")
def download_report(filename: str):
    file_path = os.path.join(REPORT_DIR, filename)
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="Report not found")
    return FileResponse(file_path, media_type="application/pdf", filename=filename)


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
