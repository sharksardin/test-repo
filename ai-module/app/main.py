from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.models import TextRequest, TextAnalysisResponse, ImageAnalysisResponse
from app.services.gpt_service import GPTService
import logging

# 로깅 설정
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="GPT Analysis API", version="1.0.0")

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# GPT 서비스 초기화
gpt_service = GPTService()

@app.get("/")
async def root():
    return {"message": "GPT Analysis API", "status": "running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "environment": settings.environment}

@app.post("/analyze/text", response_model=TextAnalysisResponse)
async def analyze_text(request: TextRequest):
    """텍스트만으로 분석"""
    try:
        logger.info(f"텍스트 분석 요청: {request.message[:50]}...")
        
        result = await gpt_service.analyze_text(request.message)
        
        return TextAnalysisResponse(
            response=result,
            success=True
        )
        
    except Exception as e:
        logger.error(f"텍스트 분석 실패: {e}")
        return TextAnalysisResponse(
            response="",
            success=False,
            error=str(e)
        )

@app.post("/analyze/image", response_model=ImageAnalysisResponse)
async def analyze_image(
    message: str = Form(...),
    image: UploadFile = File(...)
):
    """이미지와 텍스트로 분석"""
    try:
        logger.info(f"이미지 분석 요청: {message[:50]}..., 파일: {image.filename}")
        
        # 이미지 파일 검증
        if not image.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="이미지 파일만 업로드 가능합니다.")
        
        # 이미지 읽기
        image_bytes = await image.read()
        
        # GPT Vision 분석
        result = await gpt_service.analyze_image_with_text(message, image_bytes)
        
        return ImageAnalysisResponse(
            response=result,
            success=True
        )
        
    except Exception as e:
        logger.error(f"이미지 분석 실패: {e}")
        return ImageAnalysisResponse(
            response="",
            success=False,
            error=str(e)
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app", 
        host="0.0.0.0", 
        port=8000, 
        reload=True if settings.environment == "local" else False
    )
