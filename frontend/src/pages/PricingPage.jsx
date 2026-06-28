
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "../styles/PricingPage.css";
const plans = [
  {
    name: "Go",
    price: "₹19",
    duration: "INR / day",
    desc: "Keep chatting with expanded access",
    highlight: false,
    features: [
      "Unlimited messages",
      "Disappearing messages on and off",
      "Overthinking AI",
    ],
    button: "Upgrade to Go",
  },
  {
    name: "Plus",
    price: "₹349",
    duration: "INR / month",
    desc: "Unlock the full experience",
    highlight: true,
    tag: "POPULAR",
    features: [
      "Unlimited messsags",
      "Disappearing messages on and off",
      "Overthinking AI",
    ],
    button: "Upgrade to Plus",
  },
  {
    name: "Pro",
    price: "₹999",
    duration: "INR / 6 month",
    desc: "Maximize your productivity",
    highlight: false,
    features: [
      "Unlimited messages",
      "Disappearing messages on and off",
      "Overthinking AI",
    ],
    button: "Upgrade to Pro",
  },
];



export default function PricingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const fromVideoCreate = location.state?.fromVideoCreate || false;

  const handleUpgrade = (plan) => {
    navigate("/order-summary", { state: { plan, fromVideoCreate } });
  };

  return (
    <div className="auth-page pricing-page-wrapper">
        <div className="pricing-page">
          <div className="pricing-header">
            <button className="back-nav-btn" onClick={() => navigate("/")} title="Back to Chat">
              <ArrowLeft size={24} />
            </button>
            <h1 className="pricing-title">Upgrade your plan</h1>
          </div>

        <div className="pricing-container">
        {plans.map((plan, index) => (
            <div
            key={index}
            className={`pricing-card ${plan.highlight ? "highlight" : ""}`}
            >
            {plan.tag && <span className="tag">{plan.tag}</span>}

            <h2 className="plan-name">{plan.name}</h2>

            <div className="price-block">
                <span className="price">{plan.price}</span>
                <span className="duration">{plan.duration}</span>
            </div>

            <p className="desc">{plan.desc}</p>

            <button
                className={`buy-btn ${plan.disabled ? "disabled" : ""}`}
                disabled={plan.disabled}
                onClick={() => handleUpgrade(plan)}
            >
                {plan.button}
            </button>

            <div className="features">
                {plan.features.map((f, i) => (
                <p key={i}>{f}</p>
                ))}
            </div>
            </div>
        ))}
        </div>
        </div>
    </div>
  );
}