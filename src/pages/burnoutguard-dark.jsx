import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, visible];
}

function Reveal({ children, delay = 0, dir = "up" }) {
    const [ref, visible] = useInView();
    const transforms = { up: "translateY(40px)", left: "translateX(-40px)", right: "translateX(40px)" };
    return (
        <div ref={ref} style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : transforms[dir],
            transition: `opacity 0.8s ${delay}s cubic-bezier(.16,1,.3,1), transform 0.8s ${delay}s cubic-bezier(.16,1,.3,1)`
        }}>{children}</div>
    );
}

function TypeWriter({ text, speed = 60 }) {
    const [displayed, setDisplayed] = useState("");
    const [idx, setIdx] = useState(0);
    useEffect(() => {
        if (idx < text.length) {
            const t = setTimeout(() => { setDisplayed(p => p + text[idx]); setIdx(i => i + 1); }, speed);
            return () => clearTimeout(t);
        }
    }, [idx, text, speed]);
    return <span>{displayed}<span style={{ animation: "blink 1s infinite", opacity: idx < text.length ? 1 : 0 }}>|</span></span>;
}

function FloatingCard({ style, children }) {
    return (
        <div style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 16,
            backdropFilter: "blur(12px)",
            padding: "20px 24px",
            ...style
        }}>{children}</div>
    );
}

function Modal({ type, onClose }) {
    if (!type) return null;
    const content = {
        getstarted: {
            title: "Join BurnoutGuard",
            body: (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <input placeholder="Your Name" style={inp} />
                    <input placeholder="School / Institution" style={inp} />
                    <input placeholder="Email Address" style={inp} />
                    <input placeholder="Phone Number" style={inp} />
                    <button onClick={onClose} style={mbtn}>Request Demo →</button>
                </div>
            )
        },
        dashboard: {
            title: "Live Risk Dashboard",
            body: (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <p style={{ fontSize: 13, color: "#aaa", marginBottom: 8 }}>Real-time student risk monitoring</p>
                    {[
                        { name: "Aarav Singh", risk: "high", attendance: "61%", grade: "D" },
                        { name: "Priya Sharma", risk: "high", attendance: "65%", grade: "D" },
                        { name: "Rohit Kumar", risk: "medium", attendance: "74%", grade: "C" },
                        { name: "Sneha Patel", risk: "medium", attendance: "78%", grade: "C" },
                        { name: "Divya Nair", risk: "low", attendance: "92%", grade: "A" },
                        { name: "Amit Joshi", risk: "low", attendance: "95%", grade: "A+" },
                    ].map((s, i) => {
                        const rc = { high: "#ff4d4d", medium: "#ffc107", low: "#4caf50" }[s.risk];
                        return (
                            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderRadius: 10, background: rc + "11", border: `1px solid ${rc}33` }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <div style={{ width: 9, height: 9, borderRadius: "50%", background: rc, boxShadow: `0 0 8px ${rc}` }} />
                                    <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{s.name}</span>
                                </div>
                                <div style={{ display: "flex", gap: 16, fontSize: 12, color: "#aaa" }}>
                                    <span>{s.attendance}</span><span>{s.grade}</span>
                                    <span style={{ color: rc, fontWeight: 700, textTransform: "capitalize" }}>{s.risk}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )
        },
        howitworks: {
            title: "How It Works",
            body: (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    {[
                        ["01", "Data Collection", "Pulls attendance, grades, assignments, and wellness data automatically from your school systems."],
                        ["02", "AI Analysis", "ML model scores each student 0–100 on burnout risk with 90–95% accuracy."],
                        ["03", "Instant Alerts", "Teachers and parents notified immediately when risk crosses thresholds."],
                        ["04", "Intervention", "Personalized plans: tutoring, peer support, mental health resources, family meetings."],
                    ].map(([n, t, d], i) => (
                        <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                            <div style={{ minWidth: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>{n}</div>
                            <div>
                                <div style={{ fontWeight: 700, color: "#fff", marginBottom: 4 }}>{t}</div>
                                <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.6 }}>{d}</div>
                            </div>
                        </div>
                    ))}
                </div>
            )
        }
    };
    const c = content[type];
    return (
        <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, backdropFilter: "blur(4px)" }}>
            <div onClick={e => e.stopPropagation()} style={{ background: "#13131f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: 32, maxWidth: 520, width: "100%", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 32px 100px rgba(0,0,0,0.6)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                    <h2 style={{ fontFamily: "Georgia,serif", fontSize: 22, fontWeight: 700, color: "#fff" }}>{c.title}</h2>
                    <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "#fff" }}>✕</button>
                </div>
                {c.body}
            </div>
        </div>
    );
}

const inp = { padding: "12px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.15)", fontSize: 14, fontFamily: "inherit", outline: "none", width: "100%", background: "rgba(255,255,255,0.07)", color: "#fff" };
const mbtn = { padding: 13, borderRadius: 50, background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", color: "white", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "inherit" };

// Floating 3D-ish emoji blocks
function FloatingBlocks() {
    const blocks = [
        { emoji: "📊", x: "12%", y: "20%", size: 70, delay: 0 },
        { emoji: "🧠", x: "75%", y: "15%", size: 80, delay: 0.5 },
        { emoji: "🔔", x: "8%", y: "60%", size: 60, delay: 1 },
        { emoji: "📋", x: "80%", y: "55%", size: 75, delay: 0.3 },
        { emoji: "🎯", x: "55%", y: "70%", size: 65, delay: 0.8 },
        { emoji: "💡", x: "30%", y: "75%", size: 55, delay: 1.2 },
    ];
    return (
        <>
            {blocks.map((b, i) => (
                <div key={i} style={{
                    position: "absolute", left: b.x, top: b.y,
                    width: b.size, height: b.size,
                    background: "linear-gradient(135deg, rgba(124,58,237,0.3), rgba(79,110,247,0.3))",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: b.size * 0.45,
                    backdropFilter: "blur(8px)",
                    animation: `float${i % 3} ${3 + i * 0.4}s ease-in-out infinite`,
                    animationDelay: `${b.delay}s`,
                    boxShadow: "0 8px 32px rgba(124,58,237,0.2)"
                }}>{b.emoji}</div>
            ))}
        </>
    );
}

export default function App() {
    const [modal, setModal] = useState(null);
    const [activeNav, setActiveNav] = useState("Home");
    const [count, setCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const target = 34031;
        const step = Math.ceil(target / 80);
        const timer = setInterval(() => {
            setCount(c => { if (c >= target) { clearInterval(timer); return target; } return Math.min(c + step, target); });
        }, 20);
        return () => clearInterval(timer);
    }, []);

    const navLinks = ["Home", "Features", "How It Works", "Dashboard", "Contact"];

    return (
        <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#0a0a14", color: "#fff", overflowX: "hidden", minHeight: "100vh" }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        @keyframes float0 { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-18px) rotate(3deg); } }
        @keyframes float1 { 0%,100% { transform: translateY(0) rotate(2deg); } 50% { transform: translateY(-22px) rotate(-2deg); } }
        @keyframes float2 { 0%,100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-14px) rotate(4deg); } }
        @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes gradMove { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 3px; }
        input::placeholder { color: rgba(255,255,255,0.3); }
        textarea::placeholder { color: rgba(255,255,255,0.3); }
      `}</style>

            <Modal type={modal} onClose={() => setModal(null)} />

            {/* NAVBAR */}
            <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 48px", background: "rgba(10,10,20,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontFamily: "'Syne',serif", fontWeight: 800, fontSize: 20 }}>
                    🧠 Burnout<span style={{ background: "linear-gradient(90deg,#7c3aed,#4f6ef7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Guard</span>
                </div>
                <div style={{ display: "flex", gap: 32 }}>
                    {navLinks.map(l => (
                        <button key={l} onClick={() => setActiveNav(l)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 14, fontFamily: "inherit", color: activeNav === l ? "#fff" : "rgba(255,255,255,0.5)", fontWeight: activeNav === l ? 600 : 400, transition: "color 0.2s" }}>
                            {l}
                        </button>
                    ))}
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => navigate("/auth")} style={{ background: "transparent", color: "white", border: "1px solid rgba(255,255,255,0.25)", cursor: "pointer", fontSize: 14, fontFamily: "inherit", fontWeight: 500, padding: "10px 22px", borderRadius: 50, transition: "all 0.2s" }}
                        onMouseOver={e => e.currentTarget.style.borderColor = "white"}
                        onMouseOut={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"}>
                        Log In
                    </button>
                    <button onClick={() => navigate("/auth")} style={{ background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", color: "white", border: "none", cursor: "pointer", fontSize: 14, fontFamily: "inherit", fontWeight: 600, padding: "10px 24px", borderRadius: 50, transition: "opacity 0.2s" }}
                        onMouseOver={e => e.currentTarget.style.opacity = "0.85"}
                        onMouseOut={e => e.currentTarget.style.opacity = "1"}>
                        Sign Up →
                    </button>
                </div>
            </nav>

            {/* HERO */}
            <div style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", paddingTop: 80 }}>
                {/* Animated gradient bg */}
                <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(124,58,237,0.25) 0%, rgba(79,110,247,0.1) 50%, transparent 100%)" }} />
                <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

                <FloatingBlocks />

                {/* Center content */}
                <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 700, padding: "0 24px" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.4)", borderRadius: 50, padding: "6px 18px", fontSize: 13, color: "#c084fc", marginBottom: 28 }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#c084fc", animation: "pulse 2s infinite", display: "inline-block" }} />
                        AI-Powered Student Wellness Platform
                    </div>
                    <h1 style={{ fontFamily: "'Syne',serif", fontSize: "clamp(3rem,7vw,5.5rem)", fontWeight: 800, lineHeight: 1.05, marginBottom: 24 }}>
                        <TypeWriter text="Detect Burnout" speed={50} /><br />
                        <span style={{ background: "linear-gradient(135deg,#7c3aed,#4f6ef7,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundSize: "200% 200%", animation: "gradMove 4s ease infinite" }}>
                            Before It Happens
                        </span>
                    </h1>
                    <p style={{ fontSize: 18, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, maxWidth: 500, margin: "0 auto 40px" }}>
                        AI tracks attendance, grades & wellness to alert teachers and parents before students reach breaking point.
                    </p>
                    <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                        <button onClick={() => navigate("/auth")} style={{ background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", color: "white", border: "none", cursor: "pointer", fontSize: 15, fontFamily: "inherit", fontWeight: 600, padding: "14px 32px", borderRadius: 50, transition: "transform 0.2s,opacity 0.2s" }}
                            onMouseOver={e => e.currentTarget.style.transform = "translateY(-3px)"}
                            onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
                            Sign Up Free →
                        </button>
                        <button onClick={() => navigate("/auth")} style={{ background: "rgba(255,255,255,0.06)", color: "white", border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer", fontSize: 15, fontFamily: "inherit", padding: "14px 32px", borderRadius: 50, transition: "all 0.2s" }}
                            onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,0.12)"}
                            onMouseOut={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}>
                            Log In
                        </button>
                    </div>

                    {/* Social proof */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 40 }}>
                        <div style={{ display: "flex" }}>
                            {["👩‍🏫", "👨‍🎓", "👩‍🎓", "👨‍💼", "👩‍💼"].map((e, i) => (
                                <div key={i} style={{ width: 32, height: 32, borderRadius: "50%", background: `hsl(${i * 50 + 200},60%,50%)`, border: "2px solid #0a0a14", marginLeft: i ? -8 : 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{e}</div>
                            ))}
                        </div>
                        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Join <strong style={{ color: "#fff" }}>{count.toLocaleString()}</strong> others using BurnoutGuard</span>
                    </div>
                </div>

                {/* Floating cards */}
                <FloatingCard style={{ position: "absolute", left: "3%", top: "30%", width: 200, animation: "float0 4s ease-in-out infinite" }}>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>Risk Alert</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff4d4d", boxShadow: "0 0 8px #ff4d4d", animation: "pulse 1.5s infinite" }} />
                        <span style={{ fontSize: 13, fontWeight: 600 }}>Aarav Singh</span>
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>High burnout risk detected</div>
                    <div style={{ marginTop: 10, height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2 }}>
                        <div style={{ width: "87%", height: "100%", background: "linear-gradient(90deg,#ff4d4d,#ff8800)", borderRadius: 2 }} />
                    </div>
                </FloatingCard>

                <FloatingCard style={{ position: "absolute", right: "3%", top: "35%", width: 200, animation: "float1 5s ease-in-out infinite" }}>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>Live Stats</div>
                    {[{ label: "High Risk", count: 3, color: "#ff4d4d" }, { label: "Medium", count: 8, color: "#ffc107" }, { label: "Safe", count: 42, color: "#4caf50" }].map((s, i) => (
                        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                                <div style={{ width: 7, height: 7, borderRadius: "50%", background: s.color }} />
                                {s.label}
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{s.count}</span>
                        </div>
                    ))}
                    <button onClick={() => setModal("dashboard")} style={{ width: "100%", background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", color: "white", border: "none", cursor: "pointer", fontSize: 12, fontFamily: "inherit", padding: "8px", borderRadius: 8, marginTop: 4 }}>Open Dashboard →</button>
                </FloatingCard>
            </div>

            {/* STATS */}
            <Reveal>
                <div style={{ display: "flex", justifyContent: "center", gap: 64, padding: "48px 64px", borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                    {[["90–95%", "Prediction Accuracy"], ["3-Tier", "Risk Scoring"], ["Real-time", "Alert System"], ["FERPA/GDPR", "Compliant"]].map(([n, l], i) => (
                        <div key={i} style={{ textAlign: "center" }}>
                            <div style={{ fontFamily: "'Syne',serif", fontSize: 30, fontWeight: 800, background: "linear-gradient(135deg,#c084fc,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
                            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 6 }}>{l}</div>
                        </div>
                    ))}
                </div>
            </Reveal>

            {/* FEATURES */}
            <section style={{ padding: "96px 64px" }}>
                <Reveal>
                    <div style={{ textAlign: "center", marginBottom: 60 }}>
                        <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "#7c3aed", marginBottom: 12 }}>What We Detect</p>
                        <h2 style={{ fontFamily: "'Syne',serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, lineHeight: 1.2 }}>
                            Everything you need to<br /><span style={{ background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>protect every student</span>
                        </h2>
                    </div>
                </Reveal>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
                    {[
                        { icon: "📡", title: "Real-time Monitoring", desc: "Tracks attendance, grades, and assignments continuously. No manual input needed.", color: "#7c3aed" },
                        { icon: "🎯", title: "3-Tier Risk Scoring", desc: "Low, medium, high risk classification with 90–95% ML accuracy.", color: "#4f6ef7" },
                        { icon: "🔔", title: "Instant Alerts", desc: "Teachers and parents notified the moment risk levels spike.", color: "#06b6d4" },
                        { icon: "📋", title: "Teacher Dashboard", desc: "Color-coded student board with intervention recommendations.", color: "#10b981" },
                        { icon: "💬", title: "Smart Interventions", desc: "AI-personalized support plans: tutoring, therapy, family outreach.", color: "#f59e0b" },
                        { icon: "🔒", title: "Privacy First", desc: "FERPA & GDPR compliant. Secure ML pipeline with encrypted data.", color: "#ef4444" },
                    ].map((f, i) => (
                        <Reveal key={i} delay={i * 0.08}>
                            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "32px 28px", cursor: "pointer", transition: "all 0.3s", height: "100%" }}
                                onMouseOver={e => { e.currentTarget.style.background = "rgba(124,58,237,0.08)"; e.currentTarget.style.borderColor = "rgba(124,58,237,0.3)"; e.currentTarget.style.transform = "translateY(-6px)"; }}
                                onMouseOut={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                                <div style={{ width: 48, height: 48, borderRadius: 14, background: f.color + "22", border: `1px solid ${f.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 20 }}>{f.icon}</div>
                                <div style={{ fontFamily: "'Syne',serif", fontSize: 17, fontWeight: 700, marginBottom: 10 }}>{f.title}</div>
                                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{f.desc}</div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section style={{ padding: "96px 64px", background: "rgba(255,255,255,0.02)", borderRadius: 32, margin: "0 24px" }}>
                <Reveal>
                    <div style={{ textAlign: "center", marginBottom: 60 }}>
                        <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "#7c3aed", marginBottom: 12 }}>Process</p>
                        <h2 style={{ fontFamily: "'Syne',serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800 }}>
                            How <span style={{ background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>BurnoutGuard</span> works
                        </h2>
                    </div>
                </Reveal>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
                    {[
                        { n: "01", icon: "📥", title: "Collect Data", desc: "Auto-pulls attendance, grades, assignments & wellness inputs from existing systems." },
                        { n: "02", icon: "🤖", title: "AI Analyzes", desc: "ML model scores each student 0–100 for burnout risk in real-time." },
                        { n: "03", icon: "🚨", title: "Alert Sent", desc: "Instant notifications to teachers, parents, and students when risk spikes." },
                        { n: "04", icon: "🛠️", title: "Intervene", desc: "Personalized support plan generated with actionable steps for each student." },
                    ].map((s, i) => (
                        <Reveal key={i} delay={i * 0.1}>
                            <div style={{ textAlign: "center", padding: "32px 20px", position: "relative" }}>
                                {i < 3 && <div style={{ position: "absolute", top: 48, right: -12, width: 24, height: 2, background: "linear-gradient(90deg,rgba(124,58,237,0.6),transparent)", zIndex: 1 }} />}
                                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg,rgba(124,58,237,0.3),rgba(79,110,247,0.3))", border: "1px solid rgba(124,58,237,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 16px" }}>{s.icon}</div>
                                <div style={{ fontFamily: "'Syne',serif", fontSize: 13, fontWeight: 700, color: "#7c3aed", marginBottom: 8 }}>{s.n}</div>
                                <div style={{ fontFamily: "'Syne',serif", fontSize: 17, fontWeight: 700, marginBottom: 10 }}>{s.title}</div>
                                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{s.desc}</div>
                            </div>
                        </Reveal>
                    ))}
                </div>
                <div style={{ textAlign: "center", marginTop: 48 }}>
                    <button onClick={() => setModal("howitworks")} style={{ background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", color: "white", border: "none", cursor: "pointer", fontSize: 15, fontFamily: "inherit", fontWeight: 600, padding: "14px 36px", borderRadius: 50 }}>
                        Learn More →
                    </button>
                </div>
            </section>

            {/* FEATURED / PARTNERS */}
            <section style={{ padding: "96px 64px" }}>
                <Reveal>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
                        <h2 style={{ fontFamily: "'Syne',serif", fontSize: 26, fontWeight: 700 }}>Trusted by institutions</h2>
                        <button onClick={() => setModal("getstarted")} style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13, fontFamily: "inherit", padding: "8px 20px", borderRadius: 50 }}>See all →</button>
                    </div>
                </Reveal>
                <Reveal delay={0.1}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
                        {[
                            { name: "Delhi Public School", tag: "500+ Students", color: "#7c3aed" },
                            { name: "Galgotias University", tag: "2000+ Students", color: "#4f6ef7" },
                            { name: "Army Public School", tag: "800+ Students", color: "#06b6d4" },
                            { name: "IIT Delhi", tag: "1500+ Students", color: "#10b981" },
                            { name: "DPS RK Puram", tag: "600+ Students", color: "#f59e0b" },
                            { name: "Amity University", tag: "3000+ Students", color: "#ef4444" },
                            { name: "Kendriya Vidyalaya", tag: "400+ Students", color: "#8b5cf6" },
                            { name: "Ryan International", tag: "700+ Students", color: "#ec4899" },
                        ].map((p, i) => (
                            <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "20px 18px", cursor: "pointer", transition: "all 0.2s" }}
                                onMouseOver={e => { e.currentTarget.style.borderColor = p.color + "66"; e.currentTarget.style.background = p.color + "11"; }}
                                onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
                                <div style={{ width: 36, height: 36, borderRadius: 10, background: p.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, marginBottom: 10 }}>🏫</div>
                                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{p.name}</div>
                                <div style={{ fontSize: 11, color: p.color }}>{p.tag}</div>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* TESTIMONIALS */}
            <section style={{ padding: "96px 64px", background: "rgba(255,255,255,0.02)", borderRadius: 32, margin: "0 24px 24px" }}>
                <Reveal>
                    <h2 style={{ fontFamily: "'Syne',serif", fontSize: 28, fontWeight: 700, marginBottom: 40 }}>
                        There's no better way to <span style={{ background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>protect students!</span>
                    </h2>
                </Reveal>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }}>
                    {[
                        { name: "Dr. Priya Sharma", role: "Principal, Delhi Public School", text: "BurnoutGuard identified at-risk students weeks before exams. Our intervention rate improved by 3x. Every school needs this.", logo: "🏫" },
                        { name: "Prof. Ankit Verma", role: "HOD, Galgotias University", text: "The real-time dashboard changed how we support students. We catch burnout signals we used to miss entirely.", logo: "🎓" },
                        { name: "Mrs. Sunita Kapoor", role: "Parent, DPS RK Puram", text: "I got an alert about my daughter's declining attendance before I even noticed. It helped us intervene early.", logo: "👨‍👩‍👧" },
                        { name: "Rahul Mehta", role: "Student, Amity University", text: "The app told me I was heading toward burnout before I even felt it. Took a break, got tutoring, and my grades recovered.", logo: "👨‍🎓" },
                    ].map((t, i) => (
                        <Reveal key={i} delay={i * 0.1}>
                            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "28px 24px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                                    <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{t.logo}</div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                                        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{t.role}</div>
                                    </div>
                                </div>
                                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, fontStyle: "italic" }}>"{t.text}"</p>
                                <div style={{ display: "flex", gap: 2, marginTop: 14 }}>
                                    {[1, 2, 3, 4, 5].map(s => <span key={s} style={{ color: "#fbbf24", fontSize: 14 }}>★</span>)}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <div style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.15),rgba(79,110,247,0.15))", border: "1px solid rgba(124,58,237,0.2)", borderRadius: 32, margin: "24px", padding: "80px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(124,58,237,0.05) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                <Reveal>
                    <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "#7c3aed", marginBottom: 16 }}>Get Started Today</p>
                    <h2 style={{ fontFamily: "'Syne',serif", fontSize: "clamp(2rem,4vw,3.2rem)", fontWeight: 800, marginBottom: 20, lineHeight: 1.2 }}>
                        Protect your students<br /><span style={{ background: "linear-gradient(135deg,#c084fc,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>with intelligent early warning</span>
                    </h2>
                    <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.7 }}>
                        Join thousands of educators using AI to detect burnout before it derails student futures.
                    </p>
                    <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
                        <button onClick={() => setModal("getstarted")} style={{ background: "linear-gradient(135deg,#7c3aed,#4f6ef7)", color: "white", border: "none", cursor: "pointer", fontSize: 15, fontFamily: "inherit", fontWeight: 600, padding: "15px 36px", borderRadius: 50, transition: "transform 0.2s" }}
                            onMouseOver={e => e.currentTarget.style.transform = "translateY(-3px)"}
                            onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
                            Get Started Free →
                        </button>
                        <button onClick={() => setModal("dashboard")} style={{ background: "rgba(255,255,255,0.07)", color: "white", border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer", fontSize: 15, fontFamily: "inherit", padding: "15px 36px", borderRadius: 50 }}>
                            View Dashboard
                        </button>
                    </div>
                </Reveal>
            </div>

            {/* FOOTER */}
            <footer style={{ padding: "32px 64px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontFamily: "'Syne',serif", fontWeight: 800, fontSize: 18 }}>
                    🧠 Burnout<span style={{ background: "linear-gradient(90deg,#7c3aed,#4f6ef7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Guard</span>
                </div>
                <div style={{ display: "flex", gap: 28 }}>
                    {navLinks.map(l => (
                        <button key={l} onClick={() => setActiveNav(l)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "inherit", transition: "color 0.2s" }}
                            onMouseOver={e => e.target.style.color = "#fff"}
                            onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.4)"}>
                            {l}
                        </button>
                    ))}
                </div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>© 2024 BurnoutGuard. All rights reserved.</div>
            </footer>
        </div>
    );
}