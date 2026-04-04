import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Onboarding from "./pages/Onboarding";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx"
import ChatWithAi from "./pages/ChatWithAi.jsx"
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/chat" element={<ChatWithAi />} />
      </Routes>
    </Router>
  );
}

export default App;