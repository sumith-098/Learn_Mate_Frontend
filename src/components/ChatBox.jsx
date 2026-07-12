import React, { useState, useEffect, useRef } from 'react';

const ChatBox = ({ student, roomCode, onLeave }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [stompClient, setStompClient] = useState(null);
  const [connected, setConnected] = useState(false);
  
  // NEW STATE: Tracks active list of users viewing this room
  const [activeUsers, setActiveUsers] = useState([]);
  
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!roomCode) return;

    const socket = new SockJS('http://localhost:8083/matching/ws');
    const client = Stomp.over(socket);

    // CRITICAL: Pass identity headers during connection phase
    const headers = {
      roomCode: roomCode,
      studentId: student.studentId,
      studentName: student.studentName
    };

    client.connect(headers, () => {
      setConnected(true);
      
      // 1. Subscribe to standard chat messages
      client.subscribe(`/topic/chat/${roomCode}`, (payload) => {
        const msg = JSON.parse(payload.body);
        setMessages((prev) => [...prev, msg]);
      });

      // 2. NEW SUBSCRIPTION: Listen for user count/identity shifts
    // Change this line inside your client.connect() callback:
client.subscribe(`/topic/chat/${roomCode}/users`, (payload) => {
  const usersList = JSON.parse(payload.body);
  setActiveUsers(usersList);
});

      
    }, (err) => {
      console.error('WebSocket error', err);
    });

    setStompClient(client);

    return () => {
      if (client && client.connected) {
        client.disconnect();
      }
    };
  }, [roomCode, student]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !stompClient || !connected) return;

    const chatMessage = {
      senderId: student.studentId,
      senderName: student.studentName,
      roomCode: roomCode,
      message: input.trim(),
      sentAt: new Date().toISOString(),
    };

    stompClient.send('/app/chat.send', {}, JSON.stringify(chatMessage));
    setInput('');
  };

  return (
    <div className="card">
      <h2>💬 Chat Room: {roomCode}</h2>
      
      {/* VISUAL COUNTER EXTRACTION */}
      <div className="flex-row" style={{ marginBottom: '10px', alignItems: 'center', gap: '15px' }}>
        <span className="status-badge matched">
          🟢 Connected ({activeUsers.length} online)
        </span>
        <button className="danger" onClick={onLeave} style={{ width: 'auto' }}>
          Leave Room
        </button>
      </div>

      {/* USER SLIDE LIST OUTLINE - See who is active */}
      <div style={{ padding: '5px 10px', background: '#f8f9fa', borderRadius: '5px', fontSize: '13px', marginBottom: '10px' }}>
        <strong>Active Viewers:</strong> {activeUsers.map(u => u.studentName).join(', ') || 'Only you'}
      </div>

      <div className="messages">
        {messages.length === 0 ? (
          <div style={{ color: '#95a5a6', textAlign: 'center' }}>
            No messages yet. Start chatting!
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isOwn = msg.senderId === student.studentId;
            return (
              <div key={idx} className={`message ${isOwn ? 'own' : ''}`}>
                <span className="sender">{msg.senderName}</span>
                <span className="time">{new Date(msg.sentAt).toLocaleTimeString()}</span>
                <div>{msg.message}</div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type a message..."
          disabled={!connected}
        />
        <button onClick={sendMessage} disabled={!connected}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
