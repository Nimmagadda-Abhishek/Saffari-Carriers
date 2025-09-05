import React, { useState, useEffect, useRef } from 'react';
import { useLocalSearchParams } from 'expo-router';

const colors = {
  text: "#1F2937",
  background: "#FFFFFF",
  tint: "#E53E3E",
  tabIconDefault: "#9CA3AF",
  tabIconSelected: "#E53E3E",
  primary: "#E53E3E",
  secondary: "#10B981",
  accent: "#F59E0B",
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  info: "#3B82F6",
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  }
};

const ApnaDeliveryChat = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const userRole = 'customer';
  const [isTyping, setIsTyping] = useState(false);
  const [orderNumber] = useState('#APW4521');
  const messagesEndRef = useRef(null);
  const { name } = useLocalSearchParams();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (inputMessage.trim() === '') return;

    const newMessage = {
      id: Date.now().toString(),
      text: inputMessage.trim(),
      user: userRole,
      timestamp: new Date(),
      isSystem: false
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getOtherUserInfo = () => {
    return userRole === 'customer' 
      ? { name: name || 'Raj Kumar', role: 'Delivery Agent', status: 'Online', avatar: '🚚' }
      : { name: name || 'Priya Sharma', role: 'Customer', status: 'Online', avatar: '👤' };
  };

  const otherUser = getOtherUserInfo();

  return (
    <div style={{
      height: '100vh',
      backgroundColor: colors.background,
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      animation: 'fadeIn 0.3s ease-out'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #E53E3E 0%, #DC2626 100%)',
        color: colors.background,
        padding: '15px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px'
        }}>
          {otherUser.avatar}
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            margin: '0 0 2px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            {otherUser.name}
            <span style={{
              width: '8px',
              height: '8px',
              backgroundColor: colors.secondary,
              borderRadius: '50%',
              animation: 'pulse 2s infinite'
            }}></span>
          </h1>
          <p style={{
            fontSize: '14px',
            opacity: 0.9,
            margin: 0
          }}>
            {otherUser.role} • {otherUser.status}
          </p>
        </div>
        <div style={{
          textAlign: 'right',
          fontSize: '12px',
          opacity: 0.8
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>Apna</div>
          <div>{orderNumber}</div>
        </div>
      </div>

      {/* Order Info Banner */}
      <div style={{
        backgroundColor: colors.info,
        color: colors.background,
        padding: '10px 20px',
        fontSize: '14px',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
      }}>
        <span>📦</span>
        <span>Electronics Package • Estimated Delivery: Today, 3:30 PM</span>
      </div>

      {/* Messages List */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px 15px',
        background: `linear-gradient(to bottom, ${colors.gray[50]} 0%, ${colors.background} 100%)`
      }}>
        {messages.map((message, index) => {
          const isCurrentUser = message.user === userRole;
          const showAvatar = !isCurrentUser && (index === 0 || messages[index - 1].user !== message.user);
          
          return (
            <div
              key={message.id}
              style={{
                display: 'flex',
                justifyContent: isCurrentUser ? 'flex-end' : 'flex-start',
                marginBottom: '15px',
                animation: `messageSlide 0.3s ease-out ${index * 0.05}s both`
              }}
            >
              {!isCurrentUser && (
                <div style={{
                  width: '35px',
                  height: '35px',
                  borderRadius: '50%',
                  backgroundColor: colors.secondary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '10px',
                  fontSize: '16px',
                  color: colors.background,
                  opacity: showAvatar ? 1 : 0,
                  transition: 'opacity 0.2s'
                }}>
                  {otherUser.avatar}
                </div>
              )}
              
              <div style={{
                maxWidth: '75%',
                marginLeft: !isCurrentUser && !showAvatar ? '45px' : '0'
              }}>
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '20px',
                    backgroundColor: isCurrentUser ? colors.primary : colors.background,
                    borderBottomLeftRadius: isCurrentUser ? '20px' : '8px',
                    borderBottomRightRadius: isCurrentUser ? '8px' : '20px',
                    boxShadow: isCurrentUser ? 
                      '0 2px 8px rgba(229, 62, 62, 0.2)' : 
                      '0 2px 8px rgba(0,0,0,0.1)',
                    border: !isCurrentUser ? `1px solid ${colors.gray[200]}` : 'none',
                    position: 'relative',
                    transition: 'transform 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'scale(1.02)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <div style={{
                    fontSize: '16px',
                    lineHeight: '20px',
                    color: isCurrentUser ? colors.background : colors.text,
                    marginBottom: '6px'
                  }}>
                    {message.text}
                  </div>
                  <div style={{
                    fontSize: '11px',
                    color: isCurrentUser ? 'rgba(255,255,255,0.8)' : colors.gray[500],
                    textAlign: 'right'
                  }}>
                    {formatTime(message.timestamp)}
                    {isCurrentUser && <span style={{ marginLeft: '5px' }}>✓✓</span>}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div style={{
            display: 'flex',
            justifyContent: 'flex-start',
            marginBottom: '15px',
            animation: 'fadeIn 0.3s ease-out'
          }}>
            <div style={{
              width: '35px',
              height: '35px',
              borderRadius: '50%',
              backgroundColor: colors.secondary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '10px',
              fontSize: '16px',
              color: colors.background
            }}>
              {otherUser.avatar}
            </div>
            <div style={{
              padding: '12px 16px',
              borderRadius: '20px',
              backgroundColor: colors.gray[100],
              border: `1px solid ${colors.gray[200]}`,
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: colors.gray[400],
                borderRadius: '50%',
                animation: 'typing 1.4s infinite ease-in-out'
              }}></div>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: colors.gray[400],
                borderRadius: '50%',
                animation: 'typing 1.4s infinite ease-in-out 0.2s'
              }}></div>
              <div style={{
                width: '8px',
                height: '8px',
                backgroundColor: colors.gray[400],
                borderRadius: '50%',
                animation: 'typing 1.4s infinite ease-in-out 0.4s'
              }}></div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{
        display: 'flex',
        padding: '15px',
        backgroundColor: colors.background,
        borderTop: `1px solid ${colors.gray[200]}`,
        alignItems: 'flex-end',
        gap: '10px'
      }}>
        <div style={{
          flex: 1,
          position: 'relative'
        }}>
          <textarea
            style={{
              width: '100%',
              border: `2px solid ${colors.gray[200]}`,
              borderRadius: '25px',
              padding: '12px 20px',
              fontSize: '16px',
              color: colors.text,
              backgroundColor: colors.gray[50],
              resize: 'none',
              minHeight: '48px',
              maxHeight: '120px',
              outline: 'none',
              fontFamily: 'inherit',
              transition: 'border-color 0.2s ease',
              boxSizing: 'border-box'
            }}
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={(e) => {
              e.target.style.borderColor = colors.primary;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = colors.gray[200];
            }}
            rows={1}
          />
        </div>
        
        <button
          style={{
            width: '48px',
            height: '48px',
            backgroundColor: inputMessage.trim() === '' ? colors.gray[300] : colors.primary,
            border: 'none',
            borderRadius: '50%',
            color: colors.background,
            fontSize: '20px',
            cursor: inputMessage.trim() === '' ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: inputMessage.trim() !== '' ? 'scale(1.05)' : 'scale(1)'
          }}
          onClick={sendMessage}
          disabled={inputMessage.trim() === ''}
          onMouseOver={(e) => {
            if (inputMessage.trim() !== '') {
              e.target.style.transform = 'scale(1.1)';
            }
          }}
          onMouseOut={(e) => {
            e.target.style.transform = inputMessage.trim() !== '' ? 'scale(1.05)' : 'scale(1)';
          }}
        >
          ➤
        </button>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes messageSlide {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes typing {
          0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default ApnaDeliveryChat;
