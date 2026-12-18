import { useState } from "react";
import api from "../services/api";

function Login({ onLogin, onSwitch }) {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("/auth/login", form);

            const { user, token } = response.data.data;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            onLogin(user);
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>TaskPilot AI</h1>
                <p>Welcome back. Sign in to continue.</p>

                {error && <div className="error">{error}</div>}

                <input
                    type="email"
                    placeholder="Email address"
                    required
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    required
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                <button disabled={loading}>
                    {loading ? "Signing in..." : "Sign In"}
                </button>

                <p>
                    Don't have an account?{" "}
                    <span onClick={onSwitch}>Register</span>
                </p>
            </form>
        </div>
    );
}

export default Login;