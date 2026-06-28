import { useNavigate, useLocation } from "react-router-dom";
import "../styles/OrderSummary.css";

export default function OrderSummary() {
  const navigate = useNavigate();
  const location = useLocation();
  const plan = location.state?.plan || {
    name: "Go",
    price: "₹19",
    duration: "INR / day",
    desc: "Keep chatting with expanded access",
    features: [
      "Unlimited messages",
      "Disappearing messages on and off",
      "Overthinking AI",
    ],
  };
  const fromVideoCreate = location.state?.fromVideoCreate || false;

  // Extract numeric price from string (remove ₹ symbol)
  const numericPrice = parseFloat(plan.price.replace(/[^0-9.]/g, ""));
  const tax = 0; // Tax is 0% for now
  const taxAmount = (numericPrice * tax) / 100;
  const totalAmount = numericPrice + taxAmount;



  return (
    <div className="auth-page order-summary-wrapper">
      <div className="order-summary-container">
        <div className="order-header">
          <h1 className="order-title">Order Summary</h1>
          <button className="back-btn" onClick={() => navigate("/pricing")}>
            ← Back to Pricing
          </button>
        </div>

        <div className="order-content">
          {/* Plan Details Section */}
          <div className="order-section plan-details">
            <h2 className="section-title">Plan Details</h2>
            <div className="plan-card-summary">
              <h3 className="plan-name-summary">{plan.name} Plan</h3>
              <p className="plan-desc-summary">{plan.desc}</p>

              <div className="plan-header-info">
                <span className="price-summary">{plan.price}</span>
                <span className="duration-summary">{plan.duration}</span>
              </div>

              <div className="features-summary">
                <h4>Included Features:</h4>
                <ul>
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Coupon Section */}
            <div className="coupon-container">
              <input type="text" placeholder="Enter coupon code" className="coupon-input" />
              <button className="apply-btn">Apply</button>
            </div>
          </div>

          {/* Order Summary Section */}
          <div className="order-section order-details">
            <h2 className="section-title">Order Summary</h2>
            <div className="summary-table">
              <div className="summary-row">
                <span className="summary-label">{plan.name} Plan</span>
                <span className="summary-value">{plan.price}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Duration</span>
                <span className="summary-value">{plan.duration}</span>
              </div>
              <div className="summary-row summary-divider">
                <span className="summary-label">Subtotal</span>
                <span className="summary-value">{plan.price}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Tax ({tax}%)</span>
                <span className="summary-value">+₹{taxAmount.toFixed(2)}</span>
              </div>
              <div className="summary-row summary-total">
                <span className="summary-label">Total Amount</span>
                <span className="summary-value total-price">
                  ₹{totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Proceed to Payment Section */}
          <div className="proceed-section">
            <button className="proceed-btn" onClick={() => navigate("/payment-success", { state: { plan, fromVideoCreate } })}>
              Proceed to Payment
            </button>
            <p className="payment-info">
              Your payment is secure and encrypted. We accept all major payment methods.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
