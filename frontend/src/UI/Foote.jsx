import React, { useEffect, useState, useRef, useMemo } from 'react';

const Footer = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Chào bạn! Tôi là AI Agent của Just. Tôi có thể giúp gì cho bạn?' },
  ]);
  const [userInput, setUserInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  const sessionId = useMemo(() => 'session_' + Math.random().toString(36).substring(2, 10), []);
  const N8N_WEBHOOK_URL = 'http://localhost:5678/webhook-test/chat';
  const chatBodyRef = useRef(null);

  const toggleChat = () => setChatOpen(v => !v);
  const closeChat = () => setChatOpen(false);

  useEffect(() => {
    if (chatBodyRef.current) chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && chatOpen) closeChat(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [chatOpen]);

  const sendMessage = async () => {
    if (!userInput.trim() || isSending) return;
    const currentInput = userInput;
    setMessages(prev => [...prev, { sender: 'user', text: currentInput }, { sender: 'bot', text: '...', loading: true }]);
    setUserInput('');
    setIsSending(true);
    try {
      const res = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput, sessionId }),
      });
      let botReply = 'Bot không có phản hồi.';
      if (res.ok) botReply = await res.text();
      setMessages(prev => {
        const newMsgs = prev.filter(m => !m.loading);
        return [...newMsgs, { sender: 'bot', text: botReply.trim() || 'Lỗi: Phản hồi rỗng từ AI.' }];
      });
    } catch (err) {
      console.error('Lỗi chat:', err);
      setMessages(prev => {
        const newMsgs = prev.filter(m => !m.loading);
        return [...newMsgs, { sender: 'bot', text: '⚠️ Lỗi kết nối. Kiểm tra URL/CORS.' }];
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e) => { if (e.key === 'Enter') sendMessage(); };

  return (
    <div>
      <footer className="footer footer-bleed">
        <div className="footer-column">
          <h3>Hotline</h3>
          <p>Email: example@email.com</p>
          <p>Số điện thoại: 090xxxxxxx</p>
        </div>
        <div className="footer-column">
          <h3>Giới thiệu</h3>
          <p>Just là nền tảng giúp bạn kết nối và đặt chỗ nhà hàng, homestay, quán bar một cách dễ dàng và tiện lợi.</p>
        </div>
        <div className="footer-column">
          <h3>Mạng xã hội</h3>
          <p><a href="#">Facebook</a></p>
          <p><a href="#">Gmail</a></p>
        </div>
      </footer>

      <div className={`chat-widget ${chatOpen ? 'open' : ''}`}>
        <div
          id="chat-icon"
          className="chat-icon"
          role="button"
          tabIndex={0}
          aria-label={chatOpen ? 'Đóng chat' : 'Mở chat'}
          onClick={toggleChat}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleChat(); }}
        >
          <span className="chat-bubble" aria-hidden="true">💬</span>
          <span className="chat-text">Chat</span>
        </div>

        <div id="chat-box" className={`chat-box ${chatOpen ? '' : 'hidden'}`} aria-hidden={!chatOpen}>
          <div className="chat-header">
            <span>Chat với chúng tôi</span>
            <span className="close-chat" role="button" tabIndex={0} aria-label="Đóng chat" onClick={closeChat} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') closeChat(); }}>×</span>
          </div>
          <div className="chat-body" ref={chatBodyRef} onClick={(e) => e.stopPropagation()}>
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.sender === 'user' ? 'user-msg' : 'bot-msg'}`}>
                {msg.loading ? (<div className="loading-dots"><span>.</span><span>.</span><span>.</span></div>) : msg.text}
              </div>
            ))}
          </div>
          <div className="chat-footer">
            <input
              type="text"
              placeholder="Nhập tin nhắn..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isSending}
            />
            <button onClick={sendMessage} disabled={isSending}>{isSending ? '...' : 'Gửi'}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;