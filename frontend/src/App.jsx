import { useEffect, useState } from 'react';
import { Layout } from './components/Layout/Layout';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { ChatInput } from './components/Chat/ChatInput';
import { ChatResponse } from './components/Chat/ChatResponse';
import { useAuthStore } from './stores/authStore';

function App() {
  const { initAuth, isAuthenticated } = useAuthStore();
  const [showAuth, setShowAuth] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* 인증 섹션 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              {isAuthenticated() ? '로그인 완료' : '로그인 (선택)'}
            </h2>
            {!isAuthenticated() && (
              <button
                onClick={() => setShowAuth(!showAuth)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                {showAuth ? '숨기기' : '로그인/회원가입'}
              </button>
            )}
          </div>

          {!isAuthenticated() && (
            <p className="text-gray-600 mt-2">
              로그인하지 않아도 GPT 분석 기능을 사용할 수 있습니다.
            </p>
          )}
        </div>

        {/* 인증 폼 */}
        {showAuth && !isAuthenticated() && (
          <div className="max-w-md mx-auto">
            {isLogin ? (
              <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
            ) : (
              <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
            )}
          </div>
        )}

        {/* 채팅 섹션 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">GPT 분석 요청</h2>
            <ChatInput />
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">분석 결과</h2>
            <ChatResponse />
          </div>
        </div>

        {/* 사용법 안내 */}
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">사용법</h3>
          <ul className="text-blue-700 space-y-2">
            <li>• 텍스트만으로도 질문할 수 있습니다</li>
            <li>• 이미지를 함께 업로드하면 이미지 분석도 가능합니다</li>
            <li>• 로그인하지 않아도 모든 기능을 이용할 수 있습니다</li>
            <li>• 이미지는 10MB 이하의 JPG, PNG 등을 지원합니다</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}

export default App;
