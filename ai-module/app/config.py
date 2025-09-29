from pydantic_settings import BaseSettings
from pydantic import Field

class Settings(BaseSettings):
    openai_api_key: str = Field(..., env="OPENAI_API_KEY")
    environment: str = Field("local", env="ENVIRONMENT")
    
    # GPT 모델 설정
    text_model: str = "gpt-4o-mini"
    vision_model: str = "gpt-4o"
    
    # 이미지 설정
    max_image_size: int = 2048  # GPT Vision API 최적화
    
    class Config:
        env_file = ".env.local"
        env_file_encoding = "utf-8"

settings = Settings()