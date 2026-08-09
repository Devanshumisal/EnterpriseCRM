import { useState } from "react";

function Leadform({ onLeadAdded }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [phone, setPhone] = useState("");
    const [status, setStatus] = useState("New");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:5001/api/leads",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        company,
                        phone,
                        status
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage("Lead added successfully!");

                // Clear form
                setName("");
                setEmail("");
                setCompany("");
                setPhone("");
                setStatus("New");

                // Tell Leads page that a new lead was added
                if (onLeadAdded) {
                    onLeadAdded(data);
                }
            } else {
                setMessage(data.message || "Failed to add lead");
            }

        } catch (error) {
            console.error("Error adding lead:", error);
            setMessage("Unable to connect to server");
        }

        setLoading(false);
    };

    return (
        <div style={{
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            marginBottom: "30px"
        }}>

            <h2>Add New Lead</h2>

            <form onSubmit={handleSubmit}>

                {/* Name */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Name</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter lead name"
                        required
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginTop: "5px"
                        }}
                    />
                </div>

                {/* Email */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email"
                        required
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginTop: "5px"
                        }}
                    />
                </div>

                {/* Company */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Company</label>

                    <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Enter company name"
                        required
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginTop: "5px"
                        }}
                    />
                </div>

                {/* Phone */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Phone</label>

                    <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter phone number"
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginTop: "5px"
                        }}
                    />
                </div>

                {/* Status */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Status</label>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "10px",
                            marginTop: "5px"
                        }}
                    >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Qualified">Qualified</option>
                        <option value="Won">Won</option>
                        <option value="Lost">Lost</option>
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        padding: "10px 20px",
                        cursor: "pointer"
                    }}
                >
                    {loading ? "Adding..." : "Add Lead"}
                </button>

            </form>

            {message && (
                <p style={{ marginTop: "15px" }}>
                    {message}
                </p>
            )}

        </div>
    );
}

export default Leadform;