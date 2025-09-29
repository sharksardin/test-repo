from pydantic import BaseModel
from typing import Optional

class TextRequest(BaseModel):
    message: str

class ImageAnalysisResponse(BaseModel):
    response: str
    success: bool = True
    error: Optional[str] = None

class TextAnalysisResponse(BaseModel):
    response: str
    success: bool = True
    error: Optional[str] = None