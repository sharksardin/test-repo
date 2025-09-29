import React from 'react';
import { useAuthStore } from '../../stores/authStore';

export const Header = () => {
  const { user, logout, isAuthenticated } = useAuthStore();

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">GPT 분석 도구</h1>

        <div className="flex items-center space-x-4">
          {isAuthenticated() ? (
            <>
              <span className="text-blue-100">
                안녕하세요, {user?.username}님!
              </span>
              <button
                onClick={logout}
                className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors"
              >
                로그아웃
              </button>
            </>
          ) : (
            <div className="text-blue-100">로그인하지 않은 상태입니다</div>
          )}
        </div>
      </div>
    </header>
  );
};
