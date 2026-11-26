import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";
import logo from "../assets/logo.png";

export default function Signup() {
    const navigate = useNavigate();
    const dates = [2025, 2026, 2027, 2028, 2029];

    // Form state matching MongoDB User Schema
    const [formData, setFormData] = useState({
        fullname: "",
        rollnumber: "",
        email: "",
        branch: "",
        graduationyear: 2028,
        password: "",
        confirmPassword: ""
    });

    const [agreed, setAgreed] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    // Universal change handler for inputs
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
        if (errorMsg) setErrorMsg("");
    };

    // Graduation year selection
    const handleYearSelect = (year) => {
        setFormData((prev) => ({
            ...prev,
            graduationyear: year
        }));
    };

    // Form submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");

        // Frontend validations
        if (!formData.fullname || !formData.rollnumber || !formData.email || !formData.branch || !formData.password) {
            setErrorMsg("Please fill in all required fields.");
            return;
        }

        if (formData.password.length < 8) {
            setErrorMsg("Password must be at least 8 characters long.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setErrorMsg("Passwords do not match!");
            return;
        }

        if (!agreed) {
            setErrorMsg("Please accept the Terms of Service to continue.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("http://localhost:3000/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fullname: formData.fullname.trim(),
                    rollnumber: formData.rollnumber.trim(),
                    email: formData.email.trim(),
                    branch: formData.branch,
                    graduationyear: formData.graduationyear,
                    password: formData.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed.");
            }

            setSuccessMsg("Account created successfully! Redirecting to login...");
            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {
            setErrorMsg(err.message || "Failed to connect to backend server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="Signup">
            <div className="Signup-box">
                {/* Header: Icon + Title/Badge + Subtitle */}
                <div className="logo-heading">
                    <div className="logo">
                        <img src={logo} alt="DriveDesk Logo" />
                    </div>

                    <div className="brand-text">
                        <div className="brand-title-row">
                            <h2 className="brand-name">DriveDesk</h2>
                            <span className="placement-pill">PLACEMENT CLOUD</span>
                        </div>
                        <p className="brand-tagline">Campus Recruitment &amp; Interview Orchestration</p>
                    </div>
                </div>

                {/* Pill: Student Onboarding */}
                <div className="Second-box">
                    <h3>🎓 STUDENT ONBOARDING<span className="dot"></span>COHORT '25 – '29</h3>
                </div>

                {/* Main Heading & Description */}
                <div className="heading">
                    <h1>Create your student account</h1>
                </div>
                <div className="matter">
                    <p>Register with your verified institutional credentials to access university campus drives,</p>
                    <p>automated interview shortlists, and placement offers.</p>
                </div>

                {/* Form starts here */}
                <form className="signup-form" onSubmit={handleSubmit}>
                    {/* Error / Success Feedback Alerts */}
                    {errorMsg && <div className="form-alert error">{errorMsg}</div>}
                    {successMsg && <div className="form-alert success">{successMsg}</div>}

                    {/* Form Row 1: Full Name & Roll Number */}
                    <div className="form-row">
                        <div className="form-col">
                            <div className="form-label-row">
                                <label htmlFor="fullname">FULL NAME</label>
                                <span className="sub-label">Official name</span>
                            </div>
                            <input
                                type="text"
                                placeholder="e.g. Aditya Verma"
                                id="fullname"
                                name="fullname"
                                autoComplete="off"
                                value={formData.fullname}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-col">
                            <div className="form-label-row">
                                <label htmlFor="rollnumber">ROLL NUMBER / ENROLLMENT ID</label>
                                <span className="sub-label">University ID</span>
                            </div>
                            <input
                                type="text"
                                placeholder="e.g. 21BCE10482"
                                id="rollnumber"
                                name="rollnumber"
                                autoComplete="off"
                                value={formData.rollnumber}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Form Row 2: College Email & Branch */}
                    <div className="form-row">
                        <div className="form-col">
                            <div className="form-label-row">
                                <label htmlFor="email">COLLEGE / INSTITUTIONAL EMAIL</label>
                                <span className="sub-label">Required</span>
                            </div>
                            <input
                                type="email"
                                placeholder="aditya.verma@cs.stanford.edu"
                                id="email"
                                name="email"
                                autoComplete="off"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <p className="helper-text">ⓘ Must be official university domain (.edu, .ac.in)</p>
                        </div>

                        <div className="form-col">
                            <div className="form-label-row">
                                <label htmlFor="branch">BRANCH / SPECIALIZATION</label>
                                <span className="sub-label">Academic Stream</span>
                            </div>
                            <select
                                id="branch"
                                name="branch"
                                value={formData.branch}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Select Department / Major</option>
                                <option value="CSE">Computer Science &amp; Engineering</option>
                                <option value="IT">Information Technology</option>
                                <option value="AI_DS">Artificial Intelligence &amp; Data Science</option>
                                <option value="ECE">Electronics &amp; Communication Engineering</option>
                                <option value="EEE">Electrical &amp; Electronics Engineering</option>
                                <option value="MECH">Mechanical Engineering</option>
                                <option value="CIVIL">Civil Engineering</option>
                            </select>
                            <p className="helper-text">🎓 Primary discipline for recruiter eligibility mapping</p>
                        </div>
                    </div>

                    {/* Batch Cohort Section */}
                    <div className="batch">
                        <div className="first-line">
                            <h4>📅 GRADUATION BATCH COHORT</h4>
                        </div>
                        <div className="Second-line">
                            <p>Select your expected graduation year to match with active campus hiring drives</p>
                        </div>
                        <div className="years">
                            {dates.map((date) => (
                                <button
                                    key={date}
                                    type="button"
                                    className={`year-btn ${formData.graduationyear === date ? "active" : ""}`}
                                    onClick={() => handleYearSelect(date)}
                                >
                                    {date}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Form Row 3: Passwords */}
                    <div className="form-row">
                        <div className="form-col">
                            <div className="form-label-row">
                                <label htmlFor="password">CREATE PASSWORD</label>
                                <span className="sub-label security-badge">SECURITY: <strong>Standard</strong></span>
                            </div>
                            <input
                                type="password"
                                placeholder="••••••••••••"
                                id="password"
                                name="password"
                                autoComplete="new-password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <div className="strength-meter">
                                <span className="bar filled"></span>
                                <span className="bar filled"></span>
                                <span className="bar filled"></span>
                                <span className="bar"></span>
                            </div>
                            <p className="helper-text">✓ Minimum 8 characters with letters &amp; numbers</p>
                        </div>

                        <div className="form-col">
                            <div className="form-label-row">
                                <label htmlFor="confirmPassword">CONFIRM PASSWORD</label>
                            </div>
                            <input
                                type="password"
                                placeholder="••••••••••••"
                                id="confirmPassword"
                                name="confirmPassword"
                                autoComplete="new-password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                            <p className="helper-text">↻ Re-enter the exact password for identity confirmation</p>
                        </div>
                    </div>

                    {/* Terms and Conditions Checkbox */}
                    <div className="terms-row">
                        <label className="terms-label">
                            <input
                                type="checkbox"
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                            />
                            <span>
                                I agree to the <strong>DriveDesk Terms of Service</strong> and certify compliance with my institution's <strong>Placement &amp; Recruitment Code of Conduct</strong>.
                            </span>
                        </label>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="signup-submit-btn" disabled={loading}>
                        {loading ? "Registering..." : "Complete Registration & Setup Profile ➔"}
                    </button>
                </form>

                {/* Already Registered Link */}
                <div className="already-registered">
                    <p className="login-subtitle">Already registered?</p>
                    <p className="login-link-row">
                        Already have a placement account? <Link to="/login">Sign In to Portal &gt;</Link>
                    </p>
                </div>

                {/* Trust Footer */}
                <div className="trust-badges">
                    <span>🔒 256-bit TLS Encrypted</span>
                    <span>🛡 Institutional Domain Check</span>
                    <span>⚖ FERPA &amp; SOC-2 Ready</span>
                </div>
            </div>
        </div>
    );
}
