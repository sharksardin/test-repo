import { create } from 'zustand';
import { apiService } from '../services/api';

export const useAuthStore = create((set, get) => ({
  // 상태
  user: null,
  token: localStorage.getItem('token'),
  isLoading: false,

  // 초기화
  initAuth: () => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    if (token && username) {
      set({ user: { username }, token });
    }
  },

  // 로그인
  login: async (username, password) => {
    set({ isLoading: true });
    try {
      const data = await apiService.login(username, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      set({
        user: { username: data.username },
        token: data.token,
        isLoading: false,
      });
      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      return {
        success: false,
        error: error.response?.data?.error || '로그인에 실패했습니다.',
      };
    }
  },

  // 회원가입
  register: async (username, password) => {
    set({ isLoading: true });
    try {
      const data = await apiService.register(username, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      set({
        user: { username: data.username },
        token: data.token,
        isLoading: false,
      });
      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      return {
        success: false,
        error: error.response?.data?.error || '회원가입에 실패했습니다.',
      };
    }
  },

  // 로그아웃
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    set({ user: null, token: null });
  },

  // 로그인 상태 확인
  isAuthenticated: () => !!get().token,
}));
