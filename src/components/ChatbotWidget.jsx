import React, { useState } from 'react';
import clsx from 'clsx';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button className="chatbot-button" onClick={toggleChatbot} aria-label="Open Chatbot">
        {isOpen ? '✕' : '💬'}
      </button>

      {isOpen && (
        <div className="chatbot-modal">
          <div className="chatbot-modal-content">
            <div className="chatbot-modal-header">
              <h2>AI Assistant</h2>
              <button className="chatbot-modal-close" onClick={toggleChatbot} aria-label="Close Chatbot">
                ✕
              </button>
            </div>
            <iframe
              src="https://www.example.com/your-chatbot-iframe-url" // Placeholder URL
              title="AI Chatbot"
              className="chatbot-modal-iframe"
              allow="microphone;"
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}