import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PricingPage from "./pages/PricingPage.jsx";
import OrderSummary from "./pages/OrderSummary.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx"
import ChatWithAi from "./pages/ChatWithAi.jsx"
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={<ChatWithAi />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/order-summary" element={<OrderSummary />} />
      </Routes>
    </Router>
  );
}

export default App;