
import "../styles/ChatWithAi.css";
import { useState } from "react";


const modes = [
  { name: "Study Mode", icon: "📚" },
  { name: "Content Mode", icon: "✍️" },
  { name: "Code Mode", icon: "💻" },
  { name: "Career Mode", icon: "💼" },
  { name: "Emotional Mode", icon: "❤️" },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedMode, setSelectedMode] = useState(null);
  const [input, setInput] = useState("");

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      
      {/* Sidebar */}
      <div className="sidebar">
        <h2>AI</h2>
        <button className="new-chat">+ New Chat</button>

        <div className="history">
          <p>Previous Chat 1</p>
          <p>Previous Chat 2</p>
        </div>

        <button
          className="toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          Toggle Theme
        </button>
      </div>

      {/* Main Area */}
      <div className="main">
        
        {/* Modes */}
        <div className="modes">
          {modes.map((mode) => (
            <div
              key={mode.name}
              className={`mode ${selectedMode === mode.name ? "active" : ""}`}
              onClick={() => setSelectedMode(mode.name)}
            >
              {mode.icon} {mode.name}
            </div>
          ))}
        </div>

        {/* Chat Area */}
        <div className={`chat-container ${input ? "bottom" : "center"}`}>
          <input
            type="text"
            placeholder="Ask Anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

      </div>
    </div>
  );
}