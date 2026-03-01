import { useState } from "react";

const PURPLE = "#6c47ff";

function GoogleIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 2.9l5.7-5.7C34.5 6.5 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.8 1.1 8 2.9l5.7-5.7C34.5 6.5 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.3 26.8 36 24 36c-5.2 0-9.7-3.3-11.3-8H6.3C9.6 35.6 16.3 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.3 4.1-4.1 5.5l6.2 5.2C43 34.9 44 29.8 44 24c0-1.3-.1-2.6-.4-3.9z" />
        </svg>
    );
}

function InputField({ label, type = "text", value, onChange, placeholder, error }) {
    const [focused, setFocused] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const isPassword = type === "password";

    return (
        <div style={{ position: "relative", marginBottom: 16 }}>
            <div style={{
                border: `1.5px solid ${error ? "#ef4444" : focused ? PURPLE : "#e0e0e0"}`,
                borderRadius: 10, background: "#fff", transition: "border-color 0.2s",
                padding: "10px 14px", position: "relative"
            }}>
                <label style={{ fontSize: 11, color: focused || value ? (error ? "#ef4444" : PURPLE) : "#999", fontWeight: 500, display: "block", marginBottom: 2, transition: "color 0.2s" }}>{label}</label>
                <div style={{ display: "flex", alignItems: "center" }}>
                    <input
                        type={isPassword && showPass ? "text" : type}
                        value={value}
                        onChange={onChange}
                        placeholder={placeholder}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        style={{ border: "none", outline: "none", width: "100%", fontSize: 15, fontFamily: "inherit", color: "#0a0a0a", background: "transparent" }}
                    />
                    {isPassword && (
                        <button onClick={() => setShowPass(p => !p)} style={{ background: "none", border: "none", cursor: "pointer", color: "#999", fontSize: 13, padding: 0 }}>
                            {showPass ? "Hide" : "Show"}
                        </button>
                    )}
                </div>
            </div>
            {error && <p style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{error}</p>}
        </div>
    );
}

function LoginPage({ onSwitch }) {
    const [form, setForm] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.email) e.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
        if (!form.password) e.password = "Password is required";
        else if (form.password.length < 6) e.password = "Min 6 characters";
        return e;
    };

    const handleSubmit = () => {
        const e = validate();
        if (Object.keys(e).length > 0) { setErrors(e); return; }
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
            {/* Left Panel */}
            <div style={{ width: "38%", position: "relative", overflow: "hidden", borderRadius: "0 0 0 0" }}>
                <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80" alt="Students" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(108,71,255,0.7) 0%, rgba(10,10,40,0.85) 100%)" }} />
                <div style={{ position: "absolute", top: 32, left: 32 }}>
                    <div style={{ fontFamily: "Georgia, serif", fontWeight: 800, fontSize: 22, color: "white", display: "flex", alignItems: "center", gap: 8 }}>
                        🧠 Burnout<span style={{ color: "#c084fc" }}>Guard</span>
                    </div>
                </div>
                <div style={{ position: "absolute", bottom: 48, left: 32, right: 32 }}>
                    <p style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 700, color: "white", lineHeight: 1.4, marginBottom: 20 }}>
                        "We don't wait for students to fail. We act before they do."
                    </p>

                </div>

            </div>

            {/* Right Panel */}
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#fafafa", padding: 48 }}>
                <div style={{ width: "100%", maxWidth: 400 }}>
                    <h1 style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 700, marginBottom: 8, color: "#0a0a0a" }}>Welcome back</h1>
                    <p style={{ fontSize: 14, color: "#888", marginBottom: 32 }}>Log in to your BurnoutGuard account.</p>

                    {success && (
                        <div style={{ background: "#f0fff4", border: "1px solid #4caf50", borderRadius: 10, padding: "12px 16px", marginBottom: 20, fontSize: 14, color: "#166534" }}>
                            ✅ Logged in successfully!
                        </div>
                    )}

                    <InputField label="Email" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="ritikkk.sde@gmail.com" error={errors.email} />
                    <InputField label="Password" type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="••••••••••" error={errors.password} />

                    <div style={{ textAlign: "right", marginBottom: 24, marginTop: -8 }}>
                        <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: PURPLE, fontFamily: "inherit" }}>Forgot password?</button>
                    </div>

                    <button onClick={handleSubmit} style={{ width: "100%", background: PURPLE, color: "white", border: "none", cursor: "pointer", fontSize: 15, fontFamily: "inherit", fontWeight: 600, padding: "14px", borderRadius: 10, marginBottom: 16, transition: "opacity 0.2s" }}
                        onMouseOver={e => e.target.style.opacity = "0.88"}
                        onMouseOut={e => e.target.style.opacity = "1"}>
                        Log In
                    </button>

                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                        <div style={{ flex: 1, height: 1, background: "#e0e0e0" }} />
                        <span style={{ fontSize: 12, color: "#aaa" }}>OR</span>
                        <div style={{ flex: 1, height: 1, background: "#e0e0e0" }} />
                    </div>

                    <button style={{ width: "100%", background: "#f5f5f5", border: "1px solid #e0e0e0", cursor: "pointer", fontSize: 14, fontFamily: "inherit", fontWeight: 500, padding: "13px", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "background 0.2s" }}
                        onMouseOver={e => e.currentTarget.style.background = "#ececec"}
                        onMouseOut={e => e.currentTarget.style.background = "#f5f5f5"}>
                        <GoogleIcon /> Sign in with Google
                    </button>

                    <p style={{ textAlign: "center", fontSize: 14, color: "#888", marginTop: 28 }}>
                        Don't have an account?{" "}
                        <button onClick={onSwitch} style={{ background: "none", border: "none", cursor: "pointer", color: PURPLE, fontWeight: 600, fontSize: 14, fontFamily: "inherit" }}>Sign up</button>
                    </p>
                </div>
            </div>
        </div>
    );
}

function SignupPage({ onSwitch }) {
    const [form, setForm] = useState({ name: "", email: "", role: "student", password: "", confirm: "" });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.name) e.name = "Name is required";
        if (!form.email) e.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
        if (!form.password) e.password = "Password is required";
        else if (form.password.length < 6) e.password = "Min 6 characters";
        if (!form.confirm) e.confirm = "Please confirm password";
        else if (form.confirm !== form.password) e.confirm = "Passwords don't match";
        return e;
    };

    const handleSubmit = () => {
        const e = validate();
        if (Object.keys(e).length > 0) { setErrors(e); return; }
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
            {/* Left Panel */}
            <div style={{ width: "38%", position: "relative", overflow: "hidden" }}>
                <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80" alt="Dashboard" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(108,71,255,0.75) 0%, rgba(10,10,40,0.9) 100%)" }} />
                <div style={{ position: "absolute", top: 32, left: 32 }}>
                    <div style={{ fontFamily: "Georgia, serif", fontWeight: 800, fontSize: 22, color: "white", display: "flex", alignItems: "center", gap: 8 }}>
                        🧠 Burnout<span style={{ color: "#c084fc" }}>Guard</span>
                    </div>
                </div>

                <div style={{ position: "absolute", bottom: 48, left: 32, right: 32 }}>
                    <p style={{ fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 700, color: "white", lineHeight: 1.4, marginBottom: 16 }}>
                        "Simply all the tools that teachers and parents need."
                    </p>
                    <div>
                        <p style={{ fontWeight: 700, color: "white", fontSize: 14 }}>Prof. Ankit Verma</p>
                        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13 }}>HOD, Galgotias University</p>
                    </div>
                </div>
            </div>

            {/* Right Panel */}
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#fafafa", padding: 48, overflowY: "auto" }}>
                <div style={{ width: "100%", maxWidth: 400 }}>
                    <h1 style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 700, marginBottom: 8, color: "#0a0a0a" }}>Create your account</h1>
                    <p style={{ fontSize: 14, color: "#888", marginBottom: 32 }}>Join BurnoutGuard and protect your students.</p>

                    {success && (
                        <div style={{ background: "#f0fff4", border: "1px solid #4caf50", borderRadius: 10, padding: "12px 16px", marginBottom: 20, fontSize: 14, color: "#166534" }}>
                            ✅ Account created successfully!
                        </div>
                    )}

                    <InputField label="Full Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Ritik" error={errors.name} />
                    <InputField label="Email" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="ritikk.sde@gmail.com" error={errors.email} />

                    {/* Role selector */}
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ fontSize: 12, color: "#666", fontWeight: 500, display: "block", marginBottom: 8 }}>I am a...</label>
                        <div style={{ display: "flex", gap: 10 }}>
                            {["student", "teacher", "parent"].map(r => (
                                <button key={r} onClick={() => setForm(p => ({ ...p, role: r }))} style={{ flex: 1, padding: "10px", borderRadius: 10, border: `1.5px solid ${form.role === r ? PURPLE : "#e0e0e0"}`, background: form.role === r ? PURPLE + "11" : "#fff", color: form.role === r ? PURPLE : "#666", cursor: "pointer", fontSize: 13, fontFamily: "inherit", fontWeight: form.role === r ? 600 : 400, textTransform: "capitalize", transition: "all 0.2s" }}>
                                    {r === "student" ? "👨‍🎓" : r === "teacher" ? "👨‍🏫" : "👨‍👩‍👧"} {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    <InputField label="Password" type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="••••••••••" error={errors.password} />
                    <InputField label="Confirm Password" type="password" value={form.confirm} onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))} placeholder="••••••••••" error={errors.confirm} />

                    <button onClick={handleSubmit} style={{ width: "100%", background: PURPLE, color: "white", border: "none", cursor: "pointer", fontSize: 15, fontFamily: "inherit", fontWeight: 600, padding: "14px", borderRadius: 10, marginBottom: 16, transition: "opacity 0.2s" }}
                        onMouseOver={e => e.target.style.opacity = "0.88"}
                        onMouseOut={e => e.target.style.opacity = "1"}>
                        Create Account
                    </button>

                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                        <div style={{ flex: 1, height: 1, background: "#e0e0e0" }} />
                        <span style={{ fontSize: 12, color: "#aaa" }}>OR</span>
                        <div style={{ flex: 1, height: 1, background: "#e0e0e0" }} />
                    </div>

                    <button style={{ width: "100%", background: "#f5f5f5", border: "1px solid #e0e0e0", cursor: "pointer", fontSize: 14, fontFamily: "inherit", fontWeight: 500, padding: "13px", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "background 0.2s" }}
                        onMouseOver={e => e.currentTarget.style.background = "#ececec"}
                        onMouseOut={e => e.currentTarget.style.background = "#f5f5f5"}>
                        <GoogleIcon /> Sign up with Google
                    </button>

                    <p style={{ textAlign: "center", fontSize: 14, color: "#888", marginTop: 24 }}>
                        Have an account?{" "}
                        <button onClick={onSwitch} style={{ background: "none", border: "none", cursor: "pointer", color: PURPLE, fontWeight: 600, fontSize: 14, fontFamily: "inherit" }}>Log in</button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function App() {
    const [page, setPage] = useState("login");
    return (
        <>
            <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; } body { margin: 0; }`}</style>
            {page === "login" ? <LoginPage onSwitch={() => setPage("signup")} /> : <SignupPage onSwitch={() => setPage("login")} />}
        </>
    );
}