import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:5001/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                // Save logged-in user
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );

                // Save login status
                localStorage.setItem(
                    "isLoggedIn",
                    "true"
                );

                setMessage("Login successful!");

                // Go to dashboard
                setTimeout(() => {
                    navigate("/dashboard");
                }, 500);

            } else {

                setMessage(
                    data.message || "Login failed"
                );

            }

        } catch (error) {

            console.error("Login error:", error);

            setMessage(
                "Unable to connect to server"
            );

        }

        setLoading(false);
    };

    return (
        <div
            style={{
                padding: "40px",
                maxWidth: "400px",
                margin: "auto"
            }}
        >

            <h1>Enterprise CRM</h1>

            <h2>Login</h2>

            <form onSubmit={handleLogin}>

                {/* EMAIL */}

                <div style={{ marginBottom: "15px" }}>

                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        placeholder="Enter your email"
                        required
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginTop: "5px"
                        }}
                    />

                </div>


                {/* PASSWORD */}

                <div style={{ marginBottom: "15px" }}>

                    <label>Password</label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        placeholder="Enter your password"
                        required
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginTop: "5px"
                        }}
                    />

                </div>


                {/* LOGIN BUTTON */}

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "10px",
                        cursor: "pointer"
                    }}
                >
                    {loading
                        ? "Logging in..."
                        : "Login"}
                </button>

            </form>


            {/* MESSAGE */}

            {message && (
                <p
                    style={{
                        marginTop: "20px"
                    }}
                >
                    {message}
                </p>
            )}

        </div>
    );
}

export default Login;