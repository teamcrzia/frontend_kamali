import React, { useState } from "react";
import "../styles/Onboarding.css";
import { useNavigate } from "react-router-dom";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const getDaysInMonth = (month, year) => {
  if (!month || !year) return 31;
  return new Date(year, month, 0).getDate();
};

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    dobDay: "",
    dobMonth: "",
    dobYear: "",
    role: "",
    struggle: "",
  });

  const [error, setError] = useState("");

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
    setError("");
  };

  const validateStep = () => {
    switch (step) {
      case 1:
        if (!form.name.trim()) return "Please enter your name";
        break;
      case 2:
        if (!form.dobDay || !form.dobMonth || !form.dobYear)
          return "Please select your complete date of birth";
        break;
      case 3:
        if (!form.role) return "Please choose your role";
        break;
      case 4:
        if (!form.struggle) return "Please select an option";
        break;
      default:
        return "";
    }
    return "";
  };

  const next = () => {
    const err = validateStep();
    if (err) {
      setError(err);
      return;
    }
    setStep(step + 1);
  };

  const progress = (step / 5) * 100;

  const maxDays = getDaysInMonth(
    parseInt(form.dobMonth),
    parseInt(form.dobYear)
  );

  return (
    <div className="onboard-container">
      <div className="onboard-card">

        {/* Progress */}
        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }}></div>
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <h2>What's your name?</h2>
            <input
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
            {error && <p className="error">{error}</p>}
            <button onClick={next}>Next →</button>
          </>
        )}

        {/* STEP 2 — Enhanced DOB */}
        {step === 2 && (
          <>
            <h2>When were you born?</h2>
            <p className="dob-subtitle">This helps us personalize your experience</p>
            <div className="dob-picker">
              <div className="dob-select-group">
                <label className="dob-label">Day</label>
                <select
                  className="dob-select"
                  value={form.dobDay}
                  onChange={(e) => handleChange("dobDay", e.target.value)}
                >
                  <option value="">—</option>
                  {Array.from({ length: maxDays }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="dob-select-group">
                <label className="dob-label">Month</label>
                <select
                  className="dob-select"
                  value={form.dobMonth}
                  onChange={(e) => handleChange("dobMonth", e.target.value)}
                >
                  <option value="">—</option>
                  {months.map((m, i) => (
                    <option key={m} value={i + 1}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="dob-select-group">
                <label className="dob-label">Year</label>
                <select
                  className="dob-select"
                  value={form.dobYear}
                  onChange={(e) => handleChange("dobYear", e.target.value)}
                >
                  <option value="">—</option>
                  {years.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>
            {form.dobDay && form.dobMonth && form.dobYear && (
              <div className="dob-preview">
                📅 {form.dobDay} {months[parseInt(form.dobMonth) - 1]}, {form.dobYear}
              </div>
            )}
            {error && <p className="error">{error}</p>}
            <button onClick={next}>Next →</button>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <h2>What do you want help with?</h2>
            <div className="options">
              {["Student", "Creator", "Developer", "Job Seeker", "General"].map((role) => (
                <button
                  key={role}
                  className={form.role === role ? "option active" : "option"}
                  onClick={() => handleChange("role", role)}
                >
                  {role}
                </button>
              ))}
            </div>
            {error && <p className="error">{error}</p>}
            <button onClick={next}>Next →</button>
          </>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <>
            <h2>What do you struggle with?</h2>
            <div className="options">
              {["Time", "Concepts", "Consistency", "Content"].map((s) => (
                <button
                  key={s}
                  className={form.struggle === s ? "option active" : "option"}
                  onClick={() => handleChange("struggle", s)}
                >
                  {s}
                </button>
              ))}
            </div>
            {error && <p className="error">{error}</p>}
            <button onClick={next} disabled={!form.struggle}>Next →</button>
          </>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <>
            <h2>You're all set!</h2>
            <p style={{ color: "#94a3b8", marginBottom: "32px", fontSize: "0.95rem" }}>
              Your profile has been configured. Let's start chatting.
            </p>
            <button className="done-btn" onClick={() => navigate("/")}>Let's go →</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Onboarding;