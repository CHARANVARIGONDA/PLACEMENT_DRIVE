import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const getRoleHome = (role) => {
        if (role === "admin") return "/admin";
        if (role === "coordinator") return "/coordinator";
        return "/dashboard";
    };

    // Step state: "login" or "otp"
    const [step, setStep] = useState("login");

    // Form inputs
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);

    // Feedback & loading states
    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    // Step 1: Submit Email & Password to trigger OTP
    const handleSubmitLogin = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");

        if (!email.trim() || !password) {
            setErrorMsg("Please enter both email and password.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("http://localhost:3000/api/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email.trim(),
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Invalid credentials.");
            }

            // If backend requires 2FA OTP
            if (data.requireOtp) {
                setStep("otp");
                setSuccessMsg(`A 6-digit verification code has been sent to ${email.trim()}`);
            } else if (data.user) {
                // Direct login fallback
                login(data.user);
                setSuccessMsg("Login successful! Redirecting...");
                setTimeout(() => navigate(getRoleHome(data.user.role)), 1000);
            }

        } catch (err) {
            setErrorMsg(err.message || "Failed to connect to backend server.");
        } finally {
            setLoading(false);
        }
    };

    // Step 2: Submit 6-digit OTP to verify and enter portal
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");

        if (!otp.trim() || otp.trim().length !== 6) {
            setErrorMsg("Please enter the complete 6-digit verification code.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("http://localhost:3000/api/verify-otp", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email.trim().toLowerCase(),
                    otp: otp.trim()
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Invalid or expired OTP.");
            }

            setSuccessMsg("Code verified! Redirecting to your dashboard...");

            // Store user details in AuthContext + localStorage
            if (data.user) {
                login(data.user);
            }

            setTimeout(() => {
                navigate(getRoleHome(data.user?.role));
            }, 1000);

        } catch (err) {
            setErrorMsg(err.message || "OTP verification failed.");
        } finally {
            setLoading(false);
        }
    };

    // Resend OTP action
    const handleResendOtp = async () => {
        setErrorMsg("");
        setSuccessMsg("");
        setResendLoading(true);

        try {
            const response = await fetch("http://localhost:3000/api/login", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email.trim(),
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Could not resend OTP.");
            }

            setSuccessMsg(`A fresh 6-digit code has been sent to ${email.trim()}`);
            setOtp("");
        } catch (err) {
            setErrorMsg(err.message || "Failed to resend OTP.");
        } finally {
            setResendLoading(false);
        }
    };

    return (
        <div className="mainbox">
            <div className="login-box">
                {/* Header: Logo, Brand & Tag */}
                <div className="first-box">
                    <div className="brand-group">
                        <div className="logo">
                            <img src={logo} alt="DriveDesk Logo" />
                        </div>
                        <div className="heading">
                            <h2>DriveDesk</h2>
                            <p>PLACEMENT CLOUD</p>
                        </div>
                    </div>
                    <div className="point">
                        <span className="circle"></span>
                        <span className="point-text">FALL '25</span>
                    </div>
                </div>

                {/* STEP 1: LOGIN CREDENTIALS FORM */}
                {step === "login" && (
                    <>
                        <div className="second-box">
                            <div className="second-heading">
                                <h1>Welcome back</h1>
                                <p>Sign in to manage your placement journey.</p>
                            </div>
                        </div>

                        <div className="third-box">
                            <form className="validation" onSubmit={handleSubmitLogin}>
                                {errorMsg && <div className="form-alert error">{errorMsg}</div>}
                                {successMsg && <div className="form-alert success">{successMsg}</div>}

                                <div className="input-group">
                                    <label htmlFor="mail">INSTITUTIONAL EMAIL</label>
                                    <div className="input-wrapper">
                                        <span className="input-icon">✉</span>
                                        <input
                                            type="email"
                                            placeholder="aditya.verma@cs.stanford.edu"
                                            id="mail"
                                            autoComplete="off"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                if (errorMsg) setErrorMsg("");
                                            }}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="input-group">
                                    <div className="password-label-row">
                                        <label htmlFor="pass">PASSWORD</label>
                                        <a href="#forgot" className="forgot-link">Forgot password?</a>
                                    </div>
                                    <div className="input-wrapper">
                                        <span className="input-icon">🔒</span>
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••••••••••"
                                            id="pass"
                                            autoComplete="off"
                                            value={password}
                                            onChange={(e) => {
                                                setPassword(e.target.value);
                                                if (errorMsg) setErrorMsg("");
                                            }}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="eye-toggle-btn"
                                            onClick={() => setShowPassword(!showPassword)}
                                            title={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? "👁" : "👁‍🗨"}
                                        </button>
                                    </div>
                                </div>

                                <div className="remember-row">
                                    <label className="checkbox-container">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="remember-text">Remember me for 30 days</span>
                                    </label>
                                </div>

                                <button type="submit" className="login-button" disabled={loading}>
                                    <span>➔</span> {loading ? "Verifying..." : "Sign In to Portal"}
                                </button>
                            </form>
                        </div>

                        <div className="fourth-box">
                            <span className="portal-icon">❖</span>
                            <p>
                                <strong>Unified Portal:</strong> Students, placement officers, and corporate recruiters sign in together.
                            </p>
                        </div>

                        <div className="fifth-box">
                            <span className="divider-line"></span>
                            <span className="divider-text">OR INSTITUTIONAL ACCESS</span>
                            <span className="divider-line"></span>
                        </div>

                        <button type="button" className="google-btn">
                            <span className="google-icon">G</span>
                            Sign in with University SSO / Google Workspace
                        </button>

                        <div className="sixth-box">
                            <p>
                                New to DriveDesk? <Link to="/signup">Register as student or institution</Link>
                            </p>
                        </div>
                    </>
                )}

                {/* STEP 2: TWO-FACTOR OTP VERIFICATION */}
                {step === "otp" && (
                    <>
                        <div className="second-box">
                            <div className="second-heading">
                                <h1>Security Verification</h1>
                                <p>
                                    Enter the 6-digit verification code sent to <br />
                                    <strong>{email}</strong>
                                </p>
                            </div>
                        </div>

                        <div className="third-box">
                            <form className="validation" onSubmit={handleVerifyOtp}>
                                {errorMsg && <div className="form-alert error">{errorMsg}</div>}
                                {successMsg && <div className="form-alert success">{successMsg}</div>}

                                <div className="otp-box-section">
                                    <label className="otp-label" htmlFor="otp-input">
                                        ENTER 6-DIGIT OTP
                                    </label>
                                    <input
                                        type="text"
                                        id="otp-input"
                                        className="otp-styled-input"
                                        maxLength="6"
                                        placeholder="••••••"
                                        autoComplete="one-time-code"
                                        autoFocus
                                        value={otp}
                                        onChange={(e) => {
                                            const val = e.target.value.replace(/\D/g, ""); // digits only
                                            setOtp(val);
                                            if (errorMsg) setErrorMsg("");
                                        }}
                                        required
                                    />
                                    <span className="otp-expiry-note">
                                        ⏳ Code expires in <strong>5 minutes</strong>
                                    </span>
                                </div>

                                <button type="submit" className="login-button" disabled={loading}>
                                    <span>✓</span> {loading ? "Verifying Code..." : "Verify & Enter Portal"}
                                </button>
                            </form>

                            {/* OTP Actions: Resend & Back */}
                            <div className="otp-action-row">
                                <button
                                    type="button"
                                    className="otp-text-btn"
                                    onClick={handleResendOtp}
                                    disabled={resendLoading}
                                >
                                    {resendLoading ? "Resending..." : "Didn't receive code? Resend OTP"}
                                </button>

                                <button
                                    type="button"
                                    className="otp-text-btn back"
                                    onClick={() => {
                                        setStep("login");
                                        setOtp("");
                                        setErrorMsg("");
                                        setSuccessMsg("");
                                    }}
                                >
                                    ← Back to Sign In
                                </button>
                            </div>
                        </div>

                        <div className="fourth-box">
                            <span className="portal-icon">🔒</span>
                            <p>
                                <strong>2-Factor Protection:</strong> DriveDesk verifies your institutional identity to prevent unauthorized recruitment access.
                            </p>
                        </div>
                    </>
                )}

                {/* Trust Footer */}
                <div className="trust-footer">
                    <span>🔒 256-bit SSL encrypted</span>
                    <span>🛡 FERPA &amp; SOC-2 Type II Certified</span>
                </div>
            </div>
        </div>
    );
}
