import React from 'react';
import { useChatStore } from '../../stores/chatStore';

export const ChatResponse = () => {
  const { messages, clearMessages } = useChatStore();

  if (messages.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-500 text-center">
          아직 대화가 없습니다. 질문을 입력해보세요!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold">대화 기록</h3>
        <button
          onClick={clearMessages}
          className="text-red-600 hover:text-red-800 text-sm font-medium"
        >
          기록 지우기
        </button>
      </div>

      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.type === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {message.image && (
                <img
                  src={message.image}
                  alt="업로드된 이미지"
                  className="max-w-full h-auto rounded mb-2"
                />
              )}
              <p className="text-sm whitespace-pre-wrap">{message.message}</p>
              <p
                className={`text-xs mt-1 ${
                  message.type === 'user' ? 'text-blue-200' : 'text-gray-500'
                }`}
              >
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
