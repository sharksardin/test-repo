from PIL import Image
import io
import base64
import logging

logger = logging.getLogger(__name__)

class ImageService:
    
    @staticmethod
    def resize_image(image_bytes: bytes, max_size: int = 2048) -> bytes:
        """이미지를 GPT Vision API에 최적화된 크기로 리사이즈"""
        try:
            # 이미지 열기
            image = Image.open(io.BytesIO(image_bytes))
            
            # RGBA를 RGB로 변환 (필요시)
            if image.mode in ("RGBA", "P"):
                image = image.convert("RGB")
            
            # 리사이즈 (비율 유지)
            width, height = image.size
            if max(width, height) > max_size:
                if width > height:
                    new_width = max_size
                    new_height = int(height * (max_size / width))
                else:
                    new_height = max_size
                    new_width = int(width * (max_size / height))
                
                image = image.resize((new_width, new_height), Image.Resampling.LANCZOS)
                logger.info(f"이미지 리사이즈 완료: {width}x{height} -> {new_width}x{new_height}")
            
            # 바이트로 변환
            buffer = io.BytesIO()
            image.save(buffer, format="JPEG", quality=85, optimize=True)
            return buffer.getvalue()
            
        except Exception as e:
            logger.error(f"이미지 리사이즈 실패: {e}")
            return image_bytes
    
    @staticmethod
    def image_to_base64(image_bytes: bytes) -> str:
        """이미지를 base64로 인코딩"""
        return base64.b64encode(image_bytes).decode('utf-8')
