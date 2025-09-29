import { create } from 'zustand';
import { apiService } from '../services/api';

export const useChatStore = create((set, get) => ({
  // 상태
  messages: [],
  isLoading: false,
  currentMessage: '',
  currentImage: null,
  imagePreview: null,

  // 메시지 설정
  setCurrentMessage: (message) => set({ currentMessage: message }),

  // 이미지 설정
  setCurrentImage: (file) => {
    if (file) {
      const preview = URL.createObjectURL(file);
      set({ currentImage: file, imagePreview: preview });
    } else {
      set({ currentImage: null, imagePreview: null });
    }
  },

  // 채팅 분석
  analyzeChat: async () => {
    const { currentMessage, currentImage } = get();

    if (!currentMessage.trim()) {
      return { success: false, error: '메시지를 입력해주세요.' };
    }

    set({ isLoading: true });

    try {
      const response = await apiService.analyzeChat(
        currentMessage,
        currentImage
      );

      // 메시지 추가
      const newMessages = [
        ...get().messages,
        {
          id: Date.now(),
          type: 'user',
          message: currentMessage,
          image: currentImage ? get().imagePreview : null,
          timestamp: new Date(),
        },
        {
          id: Date.now() + 1,
          type: 'ai',
          message: response.response,
          timestamp: new Date(),
        },
      ];

      set({
        messages: newMessages,
        isLoading: false,
        currentMessage: '',
        currentImage: null,
        imagePreview: null,
      });

      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      return {
        success: false,
        error: error.response?.data?.error || '분석 중 오류가 발생했습니다.',
      };
    }
  },

  // 메시지 초기화
  clearMessages: () => set({ messages: [] }),
}));
