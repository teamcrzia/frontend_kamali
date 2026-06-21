import "../styles/ChatWithAi.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare, Plus, Menu, Sun, Moon, Send,
  User, Zap, Settings, PanelLeftClose, BookOpen,
  PenTool, Code, Briefcase, Heart, Copy, ThumbsUp, ThumbsDown, Check, LogOut, LogIn,
  Brain, Sparkles, X, MoreHorizontal, Share2, Trash2, Pencil, Crown
} from "lucide-react";


const initialModes = [
  { name: "General", icon: <Sparkles size={20} /> },
  { name: "Study", icon: <BookOpen size={20} /> },
  { name: "Content", icon: <PenTool size={20} /> },
  { name: "Code", icon: <Code size={20} /> },
  { name: "Career", icon: <Briefcase size={20} /> },
  { name: "Emotion", icon: <Heart size={20} /> },
  { name: "Overthinking", icon: <Brain size={20} /> },
];

const modeWelcomeText = {
  General: "How can I help you today?",
  Study: "What would you like to learn today?",
  Content: "Let's create something amazing together!",
  Code: "Ready to write some code? Let's go!",
  Career: "Let's boost your career journey!",
  Emotion: "I'm here to listen. How are you feeling?",
  Overthinking: "Let's untangle your thoughts together.",
};

const modeSuggestedQuestions = {
  General: [
    "Draft a professional email...",
    "What are some healthy dinner recipes?",
    "Explain quantum computing simply"
  ],
  Study: [
    "Create a study schedule for finals",
    "Explain the theory of relativity",
    "Quiz me on world history"
  ],
  Content: [
    "Give me 5 blog post ideas for tech",
    "Write a catchy Instagram caption",
    "Draft a tweet thread about AI"
  ],
  Code: [
    "How do I use React context?",
    "Write a Python script to scrape a website",
    "Debug this JavaScript error for me"
  ],
  Career: [
    "How to prepare for a behavioral interview?",
    "Review my resume bullet points",
    "Tips for negotiating a salary offer"
  ],
  Emotion: [
    "I'm feeling overwhelmed today...",
    "How can I manage my stress better?",
    "Help me practice mindfulness"
  ],
  Overthinking: [
    "I can't stop thinking about a mistake I made",
    "Help me break down a big decision",
    "How do I stop worrying about the future?"
  ],
};

export default function App() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => localStorage.getItem("appTheme") || "dark");
  useEffect(() => {
    localStorage.setItem("appTheme", theme);
  }, [theme]);
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth > 768);
  const [selectedMode, setSelectedMode] = useState("General");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isTemporaryChat, setIsTemporaryChat] = useState(false);
  const [activeMenuIdx, setActiveMenuIdx] = useState(null);

  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: "React Hooks Tutorial", icon: <MessageSquare size={16} /> },
    { id: 2, title: "UI/UX Best Practices", icon: <MessageSquare size={16} /> },
    { id: 3, title: "Prepare for Interview", icon: <MessageSquare size={16} /> },
  ]);



  // Auth state from localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("userName") || "User";
  });

  // Re-check auth on focus (when returning from login page)
  useEffect(() => {
    const handleFocus = () => {
      const loggedIn = localStorage.getItem("isLoggedIn") === "true";
      const name = localStorage.getItem("userName") || "User";
      setIsLoggedIn(loggedIn);
      setUserName(name);
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  // Also re-check on component mount / navigation back
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    const name = localStorage.getItem("userName") || "User";
    setIsLoggedIn(loggedIn);
    setUserName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    setIsLoggedIn(false);
    setUserName("User");
    setMessages([]);
  };

  const handleHistoryAction = (e, action, id) => {
    e.stopPropagation();
    console.log(`Action: ${action} on chat ${id}`);
    setActiveMenuIdx(null);
    // Placeholder for actual logic
  };


  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleFeedback = (idx, type) => {
    setMessages(prev => prev.map((msg, i) =>
      i === idx ? { ...msg, feedback: msg.feedback === type ? null : type } : msg
    ));
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleSend = (optionalText) => {
    const textToSend = typeof optionalText === 'string' ? optionalText : input;
    if (!textToSend.trim()) return;

    // If not logged in, show auth modal
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }

    setMessages([...messages, { role: "user", text: textToSend }]);
    if (textToSend === input) setInput("");

    // Auto-focus input after send
    setTimeout(() => inputRef.current?.focus(), 50);

    // Mock bot response
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        role: "bot",
        text: "I am SmartAI. This is a simulated response designed to showcase the new modern chat interface. The chat bubbles have been enhanced with interactive action buttons."
      }]);
    }, 1000);

    // PERSISTENCE LOGIC
    if (selectedMode === "Emotion" && isTemporaryChat) {
      console.log("Temporary Chat: This message will not be saved to DB.");
    } else {
      console.log("Stored Chat: This message will be saved to DB.");
      // Real DB save logic would happen here
    }
  };


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const renderInputArea = (variantClass) => (
    <div className={`input-area ${variantClass}`}>
      <div className="input-wrapper">
        <input
          ref={inputRef}
          type="text"
          placeholder="Message SmartAI..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          className={`send-btn ${input.trim() ? "active" : ""}`}
          onClick={handleSend}
        >
          <Send size={18} />
        </button>
      </div>
      <p className="input-disclaimer">
        SmartAI can make mistakes. Consider verifying important information.
      </p>
    </div>
  );

  return (
    <div className={`chat-app ${theme}`}>
      {/* FLOATING MENU BUTTON */}
      {!sidebarOpen && (
        <button className="icon-btn open-sidebar-btn" onClick={() => setSidebarOpen(true)}>
          <Menu size={24} />
        </button>
      )}

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div className="mobile-sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* SIDEBAR */}
      <aside className={`chat-sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-logo"><Zap size={22} fill="currentColor" /></div>
            <h2>SmartAI</h2>
          </div>
          <button className="icon-btn collapse-btn" onClick={() => setSidebarOpen(false)}>
            <PanelLeftClose size={20} />
          </button>
        </div>

        <button className="new-chat-btn" onClick={() => setMessages([])}>
          <Plus size={18} /> New Chat
        </button>

        <div className="chat-history-list">
          <p className="history-label">Recent Chats</p>
          {chatHistory.map((chat, idx) => (
            <div key={chat.id} className="history-item-wrapper">
              <div className="history-item">
                {chat.icon} <span>{chat.title}</span>
                <button 
                  className="history-menu-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMenuIdx(activeMenuIdx === idx ? null : idx);
                  }}
                >
                  <MoreHorizontal size={16} />
                </button>
              </div>
              
              {activeMenuIdx === idx && (
                <div className="history-action-menu">
                  <button onClick={(e) => handleHistoryAction(e, 'Share', chat.id)}>
                    <Share2 size={14} /> Share
                  </button>
                  <button onClick={(e) => handleHistoryAction(e, 'Rename', chat.id)}>
                    <Pencil size={14} /> Rename
                  </button>
                  <div className="menu-divider" />
                  <button className="delete-action" onClick={(e) => handleHistoryAction(e, 'Delete', chat.id)}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>


        <div className="sidebar-footer">
          <button className="footer-btn upgrade-pro-btn" onClick={() => navigate("/pricing")}>
            <Crown size={18} fill="#f59e0b" color="#f59e0b" /> 
            <span>Upgrade to Pro</span>
          </button>
          <button className="footer-btn" onClick={toggleTheme}>
            {theme === "dark" ? (
              <><Sun size={18} /> Light Mode</>
            ) : (
              <><Moon size={18} /> Dark Mode</>
            )}
          </button>
          <button className="footer-btn" onClick={() => navigate("/settings")}>
            <Settings size={18} /> Settings
          </button>

          {isLoggedIn ? (
            <div className="user-profile-section">
              <div className="user-profile-info">
                <div className="user-avatar-circle">{userName.charAt(0).toUpperCase()}</div>
                <span className="user-name">{userName}</span>
              </div>
              <button className="icon-btn logout-btn" onClick={handleLogout} title="Logout">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button className="footer-btn login-nav-btn" onClick={() => navigate("/login")}>
              <LogIn size={18} /> Log In
            </button>
          )}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="chat-main">
        {/* MODES BAR (TOP) */}
        <div className="modes-bar">
          {initialModes.map((m) => (
            <div
              key={m.name}
              className={`mode-tab ${selectedMode === m.name ? "active" : ""}`}
              onClick={() => {
                setSelectedMode(m.name);
                if (m.name !== "Emotion") setIsTemporaryChat(false);
              }}
            >
              <span className="mode-tab-icon">{m.icon}</span>
              <span>{m.name}</span>
            </div>
          ))}
        </div>

        {/* TOP RIGHT ACTIONS */}
        <div className="chat-top-actions">
          {selectedMode === "Emotion" && (
            <button 
              className={`temp-chat-toggle ${isTemporaryChat ? 'active' : ''}`}
              onClick={() => setIsTemporaryChat(!isTemporaryChat)}
              data-tooltip={isTemporaryChat ? "Temporary mode (Not saved)" : "Storage enabled (Saved)"}
            >
              <div className="layered-icon-container">
                <MessageSquare size={22} />
                {isTemporaryChat && <div className="icon-tick-overlay"><Check size={12} strokeWidth={3} /></div>}
              </div>
            </button>

          )}
        </div>


        {/* LAYOUT LOGIC */}
        {messages.length === 0 ? (
          <div className="empty-chat-container">
            <div className="welcome-logo">
              <Zap size={48} fill="currentColor" />
            </div>
            <h1>{modeWelcomeText[selectedMode]}</h1>

            <div className="suggested-questions-grid">
              {modeSuggestedQuestions[selectedMode].map((q, idx) => (
                <button 
                  key={idx}
                  className="suggested-question-card"
                  onClick={() => handleSend(q)}
                >
                  <p>{q}</p>
                </button>
              ))}
            </div>

            {/* Input centered directly below title/suggestions */}
            {renderInputArea("centered-input")}
          </div>
        ) : (
          <div className="active-chat-container">
            <div className="messages-scroll-area">
              <div className="messages-container">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`message-wrapper ${msg.role}`}>
                    <div className="message-avatar">
                      {msg.role === "user" ? <User size={20} /> : <Zap size={20} fill="currentColor" />}
                    </div>
                    <div className="message-content">
                      <div className="message-text">{msg.text}</div>
                      <div className="message-actions">
                        <button
                          className="action-btn"
                          title="Copy"
                          onClick={() => handleCopy(msg.text, idx)}
                        >
                          {copiedIndex === idx ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
                        </button>
                        {msg.role === "bot" && (
                          <>
                            <button
                              className={`action-btn ${msg.feedback === 'up' ? 'active-feedback' : ''}`}
                              title="Good Response"
                              onClick={() => handleFeedback(idx, 'up')}
                            >
                              <ThumbsUp size={16} fill={msg.feedback === 'up' ? 'currentColor' : 'none'} />
                            </button>
                            <button
                              className={`action-btn ${msg.feedback === 'down' ? 'active-feedback' : ''}`}
                              title="Bad Response"
                              onClick={() => handleFeedback(idx, 'down')}
                            >
                              <ThumbsDown size={16} fill={msg.feedback === 'down' ? 'currentColor' : 'none'} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} className="messages-end" />
              </div>
            </div>

            {/* Input anchored at the bottom */}
            {renderInputArea("bottom-input")}
          </div>
        )}
      </main>

      {/* AUTH MODAL */}
      {showAuthModal && (
        <div className="auth-modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button className="auth-modal-close" onClick={() => setShowAuthModal(false)}>
              <X size={20} />
            </button>
            <div className="auth-modal-icon">
              <Zap size={32} fill="currentColor" />
            </div>
            <h3>Join SmartAI to continue</h3>
            <p>Sign in to unlock the full power of SmartAI — save chats, personalize responses, and more.</p>
            <div className="auth-modal-buttons">
              <button className="auth-modal-btn login" onClick={() => navigate("/login")}>
                Log In
              </button>
              <button className="auth-modal-btn signup" onClick={() => navigate("/signup")}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
