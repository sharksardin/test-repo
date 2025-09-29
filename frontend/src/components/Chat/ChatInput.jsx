import { useChatStore } from '../../stores/chatStore';
import { ImagePreview } from './ImagePreview';

export const ChatInput = () => {
  const {
    currentMessage,
    currentImage,
    imagePreview,
    isLoading,
    setCurrentMessage,
    setCurrentImage,
    analyzeChat,
  } = useChatStore();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await analyzeChat();
    if (!result.success && result.error) {
      alert(result.error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // 파일 크기 체크 (10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('파일 크기는 10MB를 초과할 수 없습니다.');
        return;
      }

      // 이미지 파일 체크
      if (!file.type.startsWith('image/')) {
        alert('이미지 파일만 업로드 가능합니다.');
        return;
      }

      setCurrentImage(file);
    }
  };

  const removeImage = () => {
    setCurrentImage(null);
    // 파일 input 초기화
    const fileInput = document.getElementById('image-input');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            질문을 입력하세요
          </label>
          <textarea
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            placeholder="GPT에게 물어보고 싶은 내용을 입력하세요..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 text-sm font-bold mb-2">
            이미지 업로드 (선택)
          </label>
          <input
            id="image-input"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
          />
        </div>

        <ImagePreview imagePreview={imagePreview} onRemove={removeImage} />

        <button
          type="submit"
          disabled={isLoading || !currentMessage.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3 px-4 rounded-md transition-colors flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              분석 중...
            </>
          ) : (
            '분석하기'
          )}
        </button>
      </form>
    </div>
  );
};
