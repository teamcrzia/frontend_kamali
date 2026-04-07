import React, { useState } from "react";
import "../styles/Onboarding.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    dob: null,   // ✅ add this
    role: "",
    interest: "",
    goal: "",
    responseStyle: "",
    struggle: "",
  });

  const [error, setError] = useState("");

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
    setError(""); // clear error when user interacts
  };

  // ✅ VALIDATION FUNCTION
  const validateStep = () => {
    switch (step) {
      case 1:
        if (!form.name.trim()) return "Please enter your name";
        break;
      case 2:
        if (!form.dob) return "Please select your date of birth";
        break;
      case 3:
        if (!form.role) return "Please choose your role";
        break;
      case 4:
        if (!form.interest) return "Please provide this detail";
        break;
      case 5:
        if (!form.goal) return "Please select your goal";
        break;
      case 6:
        if (!form.responseStyle) return "Please select a response style";
        break;
      case 7:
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

  const progress = (step / 8) * 100;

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
            <h2>What’s your name?</h2>
            <input
              type="text"
              placeholder="Enter your name"
              onChange={(e) => handleChange("name", e.target.value)}
            />
            {error && <p className="error">{error}</p>}
            <button onClick={next}>Next →</button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h2>Select your Date of Birth</h2>

            <div className="calendar-container">
              <DatePicker
                selected={form.dob}
                onChange={(date) => handleChange("dob", date)}
                dateFormat="dd/MM/yyyy"
                showYearDropdown
                scrollableYearDropdown
                yearDropdownItemNumber={100}
                maxDate={new Date()} // prevent future dates
                placeholderText="Select your date of birth"
                className="date-input"
              />
            </div>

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
            <h2>Tell us more</h2>
            <input
              placeholder="Enter your interest / detail"
              onChange={(e) => handleChange("interest", e.target.value)}
            />
            {error && <p className="error">{error}</p>}
            <button onClick={next}>Next →</button>
          </>
        )}

        {/* STEP 5 */}
        {step === 5 && (
            <>
                <h2>Your goal?</h2>
                <div className="options">
                {["Learn", "Build Projects", "Get Job", "Practice"].map((g) => (
                    <button
                    key={g}
                    className={form.goal === g ? "option active" : "option"}
                    onClick={() => handleChange("goal", g)}
                    >
                    {g}
                    </button>
                ))}
                </div>
                {error && <p className="error">{error}</p>}
                <button onClick={next} disabled={!form.goal}>
                Next →
                </button>
            </>
        )}

        {step === 6 && (
            <>
                <h2>How should AI respond?</h2>
                <div className="options">
                {["Simple", "Detailed", "Friendly", "Professional"].map((r) => (
                    <button
                    key={r}
                    className={form.responseStyle === r ? "option active" : "option"}
                    onClick={() => handleChange("responseStyle", r)}
                    >
                    {r}
                    </button>
                ))}
                </div>
                {error && <p className="error">{error}</p>}
                <button onClick={next} disabled={!form.responseStyle}>
                Next →
                </button>
            </>
        )}

        {/* STEP 7 */}
        {step === 7 && (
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
                <button onClick={next} disabled={!form.struggle}>
                Next →
                </button>
            </>       
        )}

        {/* STEP 8 */}
        {step === 8 && (
          <>
            <h2>You're all set!</h2>
            <p style={{ color: "#94a3b8", marginBottom: "32px", fontSize: "0.95rem" }}>
              Your profile has been configured. Let's start chatting.
            </p>
            <button className="done-btn" onClick={() => navigate("/chat")}>Let's go →</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Onboarding;