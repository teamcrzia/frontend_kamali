import "../styles/ChatWithAi.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  MessageSquare, Plus, Menu, Sun, Moon, Send,
  User, Zap, Settings, PanelLeftClose, BookOpen,
  PenTool, Code, Briefcase, Heart, Copy, ThumbsUp, ThumbsDown, Check, LogOut, LogIn,
  Brain, Sparkles, X, MoreHorizontal, Share2, Trash2, Pencil, Crown,
  File, Camera, Monitor, Image,
  Mail, UtensilsCrossed, Atom, CalendarDays, Globe, FlaskConical,
  HelpCircle, Lightbulb, Terminal, Bug,
  ClipboardList, Star, TrendingUp, Frown, Wind, Flower2, Repeat2, Scale, Clock
} from "lucide-react";

const Instagram = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Twitter = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);


// Theme-aware SVG icons for Create Image / Create Video
const CreateImageIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

const CreateVideoIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" />
  </svg>
);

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
    { icon: <Mail size={18} />, text: "Draft a professional email..." },
    { icon: <UtensilsCrossed size={18} />, text: "What are some healthy dinner recipes?" },
    { icon: <Atom size={18} />, text: "Explain quantum computing simply" },
  ],
  Study: [
    { icon: <CalendarDays size={18} />, text: "Create a study schedule for finals" },
    { icon: <FlaskConical size={18} />, text: "Explain the theory of relativity" },
    { icon: <Globe size={18} />, text: "Quiz me on world history" },
  ],
  Content: [
    { icon: <Lightbulb size={18} />, text: "Give me 5 blog post ideas for tech" },
    { icon: <Instagram size={18} />, text: "Write a catchy Instagram caption" },
    { icon: <Twitter size={18} />, text: "Draft a tweet thread about AI" },
  ],
  Code: [
    { icon: <HelpCircle size={18} />, text: "How do I use React context?" },
    { icon: <Terminal size={18} />, text: "Write a Python script to scrape a website" },
    { icon: <Bug size={18} />, text: "Debug this JavaScript error for me" },
  ],
  Career: [
    { icon: <ClipboardList size={18} />, text: "How to prepare for a behavioral interview?" },
    { icon: <Star size={18} />, text: "Review my resume bullet points" },
    { icon: <TrendingUp size={18} />, text: "Tips for negotiating a salary offer" },
  ],
  Emotion: [
    { icon: <Frown size={18} />, text: "I'm feeling overwhelmed today..." },
    { icon: <Wind size={18} />, text: "How can I manage my stress better?" },
    { icon: <Flower2 size={18} />, text: "Help me practice mindfulness" },
  ],
  Overthinking: [
    { icon: <Repeat2 size={18} />, text: "I can't stop thinking about a mistake I made" },
    { icon: <Scale size={18} />, text: "Help me break down a big decision" },
    { icon: <Clock size={18} />, text: "How do I stop worrying about the future?" },
  ],
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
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

  // Create Image / Create Video mode state
  const [createMode, setCreateMode] = useState(null); // null | 'image' | 'video'

  // Attachments State & Refs
  const [attachments, setAttachments] = useState([]);
  const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false);
  const [webcamOpen, setWebcamOpen] = useState(false);
  const [webcamStream, setWebcamStream] = useState(null);
  const webcamStreamRef = useRef(null); // always-current ref to avoid state closure bug
  const [isMobileDevice, setIsMobileDevice] = useState(window.innerWidth <= 768);

  const fileInputRef = useRef(null);
  const photoInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileDevice(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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

  // Close menus on outside click
  useEffect(() => {
    const handleOutsideClick = () => {
      setActiveMenuIdx(null);
      setAttachmentMenuOpen(false);
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);


  // Detect return from PaymentSuccess with videoMode flag
  useEffect(() => {
    if (location.state?.activateVideoMode) {
      setCreateMode("video");
      // Clear state so refresh doesn't re-trigger
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    const newAttachments = files.map(file => ({
      id: Date.now() + Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file),
      file: file
    }));
    
    setAttachments(prev => [...prev, ...newAttachments]);
    setAttachmentMenuOpen(false);
    e.target.value = "";
  };

  const removeAttachment = (id) => {
    setAttachments(prev => {
      const target = prev.find(att => att.id === id);
      if (target && target.url) {
        URL.revokeObjectURL(target.url);
      }
      return prev.filter(att => att.id !== id);
    });
  };

  const startWebcam = async () => {
    try {
      setAttachmentMenuOpen(false);
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      // Store in ref immediately so capturePhoto always reads the live value
      webcamStreamRef.current = stream;
      setWebcamStream(stream);
      setWebcamOpen(true);
      // Attach stream to video element once modal is in DOM using rAF loop
      const attachStream = () => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        } else {
          requestAnimationFrame(attachStream);
        }
      };
      requestAnimationFrame(attachStream);
    } catch (err) {
      console.error("Webcam access error:", err);
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        alert("Camera permission denied. Please allow camera access in your browser settings.");
      } else if (err.name === "NotFoundError") {
        alert("No camera found. Please connect a camera and try again.");
      } else {
        alert("Could not access camera: " + err.message);
      }
    }
  };

  const stopWebcam = () => {
    const stream = webcamStreamRef.current;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      webcamStreamRef.current = null;
      setWebcamStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setWebcamOpen(false);
  };

  // ── Shared helper: push a Blob as an attachment preview in the input area ──
  const addBlobAsAttachment = (blob, filename, mimeType) => {
    if (!blob) {
      alert("Capture failed — no image was produced. Please try again.");
      return;
    }
    // Use Blob directly with URL.createObjectURL (no new File() needed)
    const url = URL.createObjectURL(blob);
    const attachment = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      name: filename,
      type: mimeType,
      url,
      file: blob,
    };
    setAttachments(prev => [...prev, attachment]);
  };

  const capturePhoto = async () => {
    const stream = webcamStreamRef.current;
    const video = videoRef.current;
    if (!stream || !video) { alert("Camera not active. Please open camera and try again."); return; }

    // Wait for video to have a decodable frame if not ready yet
    if (video.readyState < 2) {
      await new Promise(resolve => {
        video.addEventListener("canplay", resolve, { once: true });
        setTimeout(resolve, 2000);
      });
    }

    const width = video.videoWidth || 640;
    const height = video.videoHeight || 480;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(video, 0, 0, width, height);

    // Stop camera before async blob — canvas already has the pixels
    stopWebcam();

    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.92));
    addBlobAsAttachment(blob, `photo_${Date.now()}.jpg`, "image/jpeg");
  };

  const captureScreenshot = async () => {
    try {
      setAttachmentMenuOpen(false);

      // Step 1: Open the browser's native screen/tab/window picker
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: "always" },
        audio: false,
      });

      // Step 2: Attach stream to a hidden video element (must be in DOM for frame decoding)
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.style.cssText = "position:fixed;top:-9999px;left:-9999px;";
      document.body.appendChild(video);
      video.srcObject = stream;

      // Step 3: Wait for the 'playing' event — this guarantees real frames are decoded
      await new Promise((resolve) => {
        video.addEventListener("playing", resolve, { once: true });
        video.play().catch(() => {});
        setTimeout(resolve, 4000); // safety timeout
      });

      // Step 4: Wait one extra rAF cycle for the frame to be committed to the compositor
      await new Promise(r => requestAnimationFrame(r));

      // Step 5: Draw to canvas
      const width = video.videoWidth || 1280;
      const height = video.videoHeight || 720;
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(video, 0, 0, width, height);

      // Step 6: Stop stream and clean up DOM
      stream.getTracks().forEach(t => t.stop());
      video.srcObject = null;
      document.body.removeChild(video);

      // Step 7: Get blob and add as attachment
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
      addBlobAsAttachment(blob, `screenshot_${Date.now()}.png`, "image/png");

    } catch (err) {
      console.error("Screen capture error:", err);
      // NotAllowedError / AbortError = user closed the picker — silent
      if (err.name !== "NotAllowedError" && err.name !== "AbortError") {
        alert("Could not capture screenshot. Please try again.");
      }
    }
  };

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
    if (action === "Delete") {
      setChatHistory(prev => prev.filter(chat => chat.id !== id));
    } else if (action === "Rename") {
      const chatToRename = chatHistory.find(chat => chat.id === id);
      const newTitle = prompt("Rename chat:", chatToRename?.title || "");
      if (newTitle && newTitle.trim()) {
        setChatHistory(prev => prev.map(chat => chat.id === id ? { ...chat, title: newTitle.trim() } : chat));
      }
    } else if (action === "Share") {
      const shareUrl = `${window.location.origin}/chat/${id}`;
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert("Share link copied to clipboard!");
      }).catch(err => {
        console.error("Could not copy text: ", err);
      });
    }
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

  // Create Image / Video handlers
  const handleCreateImage = () => {
    setCreateMode(createMode === "image" ? null : "image");
    setInput("");
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleCreateVideo = () => {
    // Navigate to pricing; PaymentSuccess will return with flag
    navigate("/pricing", { state: { fromVideoCreate: true } });
  };

  const handleSend = (optionalText) => {
    const textToSend = typeof optionalText === 'string' ? optionalText : input;
    if (!textToSend.trim() && attachments.length === 0 && !createMode) return;
    // Build final text with create prefix if needed
    let finalText = textToSend;
    if (createMode === "image" && textToSend.trim()) {
      finalText = `[Create Image] ${textToSend.trim()}`;
    } else if (createMode === "video" && textToSend.trim()) {
      finalText = `[Create Video] ${textToSend.trim()}`;
    }

    // If not logged in, show auth modal
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }

    setMessages([...messages, { 
      role: "user", 
      text: finalText,
      attachments: [...attachments],
      createMode: createMode,
    }]);
    if (textToSend === input) setInput("");
    setAttachments([]);
    setCreateMode(null);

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

  useEffect(() => {
    const textarea = inputRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [input, createMode]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const renderInputArea = (variantClass) => (
    <div className={`input-area ${variantClass}`}>
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
        multiple
      />
      <input
        type="file"
        ref={photoInputRef}
        style={{ display: "none" }}
        accept="image/*"
        onChange={handleFileChange}
        multiple
      />
      <input
        type="file"
        ref={cameraInputRef}
        style={{ display: "none" }}
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
      />

      <div className="input-wrapper-container">
        {attachments.length > 0 && (
          <div className="attachment-previews-container">
            {attachments.map((att) => (
              <div key={att.id} className="attachment-preview-card">
                {att.type.startsWith("image/") ? (
                  <img src={att.url} alt={att.name} className="att-preview-img" />
                ) : (
                  <div className="att-preview-file-icon">
                    <File size={20} />
                  </div>
                )}
                <span className="att-preview-name">{att.name}</span>
                <button
                  className="remove-att-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeAttachment(att.id);
                  }}
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className={`input-wrapper ${createMode ? "input-wrapper--create" : ""}`}>
          <button
            type="button"
            className={`attach-btn ${attachmentMenuOpen ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setAttachmentMenuOpen(!attachmentMenuOpen);
            }}
          >
            <Plus size={20} />
          </button>
          
          {attachmentMenuOpen && (
            <div className="attachment-menu" onClick={(e) => e.stopPropagation()}>
              {isMobileDevice ? (
                <>
                  <button onClick={() => fileInputRef.current?.click()}>
                    <File size={16} /> Files
                  </button>
                  <button onClick={() => photoInputRef.current?.click()}>
                    <Image size={16} /> Photo
                  </button>
                  <button onClick={() => cameraInputRef.current?.click()}>
                    <Camera size={16} /> Camera
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => fileInputRef.current?.click()}>
                    <File size={16} /> Add photos and files
                  </button>
                  <button onClick={captureScreenshot}>
                    <Monitor size={16} /> Take screenshot
                  </button>
                  <button onClick={startWebcam}>
                    <Camera size={16} /> Take photo
                  </button>
                </>
              )}
            </div>
          )}

          {/* Create mode tag shown inside input row */}
          {createMode && (
            <div className={`create-mode-tag create-mode-tag--${createMode}`}>
              <span className="create-mode-tag-icon">
                {createMode === "image" ? <CreateImageIcon size={15} /> : <CreateVideoIcon size={15} />}
              </span>
              <span className="create-mode-tag-label">
                <span className="create-mode-prefix">Create </span>
                {createMode === "image" ? "image" : "video"}
              </span>
              <button
                className="create-mode-tag-close"
                onClick={() => setCreateMode(null)}
                title="Remove"
              >
                <X size={12} />
              </button>
            </div>
          )}

          <textarea
            ref={inputRef}
            placeholder={createMode ? (createMode === "image" ? "Describe the image..." : "Describe the video...") : "Message SmartAI..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
          <button
            className={`send-btn ${input.trim() || attachments.length > 0 || createMode ? "active" : ""}`}
            onClick={handleSend}
          >
            <Send size={18} />
          </button>
        </div>

        {/* CREATE BUTTONS ROW */}
        <div className="create-buttons-row">
          <button
            className={`create-action-btn create-action-btn--image ${createMode === "image" ? "active" : ""}`}
            onClick={handleCreateImage}
          >
            <CreateImageIcon size={17} />
            <span>Create image</span>
          </button>
          <button
            className="create-action-btn create-action-btn--video"
            onClick={handleCreateVideo}
          >
            <CreateVideoIcon size={17} />
            <span>Create video</span>
          </button>
        </div>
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
                  onClick={() => handleSend(q.text)}
                >
                  <span className="suggested-question-icon">{q.icon}</span>
                  <p>{q.text}</p>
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
                      {msg.attachments && msg.attachments.length > 0 && (
                        <div className="message-attachments">
                          {msg.attachments.map((att) => (
                            <div key={att.id} className="message-attachment-item">
                              {att.type.startsWith("image/") ? (
                                <img
                                  src={att.url}
                                  alt={att.name}
                                  className="message-attachment-img"
                                  onClick={() => window.open(att.url, '_blank')}
                                />
                              ) : (
                                <a
                                  href={att.url}
                                  download={att.name}
                                  className="message-attachment-file"
                                >
                                  <File size={16} />
                                  <span>{att.name}</span>
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      {msg.text && <div className="message-text">{msg.text}</div>}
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

      {/* WEBCAM CAPTURE MODAL */}
      {webcamOpen && (
        <div className="webcam-modal-overlay">
          <div className="webcam-modal">
            <button className="webcam-modal-close" onClick={stopWebcam}>
              <X size={20} />
            </button>
            <h3>Take a Photo</h3>
            <div className="webcam-video-container">
              <video ref={videoRef} autoPlay playsInline muted />
            </div>
            <div className="webcam-modal-buttons">
              <button className="webcam-capture-btn" onClick={capturePhoto}>
                Capture Photo
              </button>
              <button className="webcam-cancel-btn" onClick={stopWebcam}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
