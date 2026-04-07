import "../styles/ChatWithAi.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare, Plus, Menu, Sun, Moon, Send,
  User, Zap, Settings, PanelLeftClose, BookOpen,
  PenTool, Code, Briefcase, Heart, Copy, ThumbsUp, ThumbsDown, Check, LogOut
} from "lucide-react";

const initialModes = [
  { name: "Study", icon: <BookOpen size={20} /> },
  { name: "Content", icon: <PenTool size={20} /> },
  { name: "Code", icon: <Code size={20} /> },
  { name: "Career", icon: <Briefcase size={20} /> },
  { name: "Emotion", icon: <Heart size={20} /> },
];

export default function App() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState("dark");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedMode, setSelectedMode] = useState("Study");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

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

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input }]);
    setInput("");

    // Auto-focus input after send
    setTimeout(() => inputRef.current?.focus(), 50);

    // Mock bot response
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        role: "bot",
        text: "I am SmartAI. This is a simulated response designed to showcase the new modern chat interface. The chat bubbles have been enhanced with interactive action buttons."
      }]);
    }, 1000);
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
          <div className="history-item">
            <MessageSquare size={16} /> React Hooks Tutorial
          </div>
          <div className="history-item">
            <MessageSquare size={16} /> UI/UX Best Practices
          </div>
          <div className="history-item">
            <MessageSquare size={16} /> Prepare for Interview
          </div>
        </div>

        <div className="sidebar-footer">
          <button className="footer-btn" onClick={toggleTheme}>
            {theme === "dark" ? (
              <><Sun size={18} /> Light Mode</>
            ) : (
              <><Moon size={18} /> Dark Mode</>
            )}
          </button>
          <button className="footer-btn">
            <Settings size={18} /> Settings
          </button>

          <div className="user-profile-section">
            <div className="user-profile-info">
              <div className="user-avatar-circle">N</div>
              <span className="user-name">User_Name</span>
            </div>
            <button className="icon-btn logout-btn" onClick={() => navigate("/")} title="Logout">
              <LogOut size={18} />
            </button>
          </div>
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
              onClick={() => setSelectedMode(m.name)}
            >
              <span className="mode-tab-icon">{m.icon}</span>
              <span>{m.name}</span>
            </div>
          ))}
        </div>

        {/* LAYOUT LOGIC */}
        {messages.length === 0 ? (
          <div className="empty-chat-container">
            <div className="welcome-logo">
              <Zap size={48} fill="currentColor" />
            </div>
            <h1>How can I help you today?</h1>

            {/* Input centered directly below title */}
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
    </div>
  );
}
