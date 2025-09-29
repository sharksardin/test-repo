from openai import OpenAI
from app.config import settings
from app.services.image_service import ImageService
import logging

logger = logging.getLogger(__name__)

class GPTService:
    def __init__(self):
        self.client = OpenAI(api_key=settings.openai_api_key)
        self.image_service = ImageService()
    
    async def analyze_text(self, message: str) -> str:
        """텍스트만으로 GPT 분석"""
        try:
            response = self.client.chat.completions.create(
                model=settings.text_model,
                messages=[
                    {
                        "role": "system",
                        "content": "당신은 도움이 되는 AI 어시스턴트입니다. 사용자의 질문에 정확하고 유용한 답변을 제공해주세요."
                    },
                    {
                        "role": "user",
                        "content": message
                    }
                ],
                max_tokens=1000,
                temperature=0.7
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            logger.error(f"GPT 텍스트 분석 실패: {e}")
            raise Exception(f"텍스트 분석 중 오류가 발생했습니다: {e}")
    
    async def analyze_image_with_text(self, message: str, image_bytes: bytes) -> str:
        """이미지와 텍스트로 GPT Vision 분석"""
        try:
            # 이미지 리사이즈
            resized_image = self.image_service.resize_image(
                image_bytes, 
                settings.max_image_size
            )
            
            # base64 인코딩
            base64_image = self.image_service.image_to_base64(resized_image)
            
            response = self.client.chat.completions.create(
                model=settings.vision_model,
                messages=[
                    {
                        "role": "system",
                        "content": "당신은 이미지를 분석하고 텍스트 질문에 답변하는 AI 어시스턴트입니다. 이미지의 내용을 자세히 관찰하고 사용자의 질문에 정확하게 답변해주세요."
                    },
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "text",
                                "text": message
                            },
                            {
                                "type": "image_url",
                                "image_url": {
                                    "url": f"data:image/jpeg;base64,{base64_image}"
                                }
                            }
                        ]
                    }
                ],
                max_tokens=1000,
                temperature=0.7
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            logger.error(f"GPT 이미지 분석 실패: {e}")
            raise Exception(f"이미지 분석 중 오류가 발생했습니다: {e}")
