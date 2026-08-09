import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Leads() {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        company: "",
        email: "",
        phone: "",
        status: "New",
        dealValue: 0
    });

    // ==========================================
    // FETCH LEADS
    // ==========================================

    const fetchLeads = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                "http://127.0.0.1:5001/api/leads"
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error("Failed to fetch leads");
            }

            setLeads(data);

        } catch (error) {
            console.error("Error fetching leads:", error);
            setMessage("Unable to load leads.");
        }

        setLoading(false);
    };


    useEffect(() => {
        fetchLeads();
    }, []);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]:
                name === "dealValue"
                    ? Number(value)
                    : value
        });
    };


    // ==========================================
    // CREATE LEAD
    // ==========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://127.0.0.1:5001/api/leads",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to create lead"
                );
            }

            setMessage("Lead created successfully!");

            setFormData({
                name: "",
                company: "",
                email: "",
                phone: "",
                status: "New",
                dealValue: 0
            });

            setShowForm(false);

            fetchLeads();

        } catch (error) {
            console.error("Error creating lead:", error);
            setMessage(error.message);
        }
    };


    // ==========================================
    // DELETE LEAD
    // ==========================================

    const deleteLead = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this lead?"
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch(
                `http://127.0.0.1:5001/api/leads/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to delete lead"
                );
            }

            setMessage("Lead deleted successfully!");

            fetchLeads();

        } catch (error) {
            console.error("Error deleting lead:", error);
            setMessage(error.message);
        }
    };


    // ==========================================
    // STATUS STYLE
    // ==========================================

    const getStatusStyle = (status) => {

        const styles = {
            New: {
                backgroundColor: "#e8f0ff",
                color: "#2864e8"
            },

            Contacted: {
                backgroundColor: "#fff4d6",
                color: "#a66b00"
            },

            Qualified: {
                backgroundColor: "#e8f8ef",
                color: "#16834b"
            },

            Won: {
                backgroundColor: "#dff7e8",
                color: "#11733f"
            },

            Lost: {
                backgroundColor: "#ffe5e5",
                color: "#c62828"
            }
        };

        return (
            styles[status] || {
                backgroundColor: "#eeeeee",
                color: "#555"
            }
        );
    };


    return (
        <div style={pageStyle}>

            {/* ==========================================
                SIDEBAR
            ========================================== */}

            <aside style={sidebarStyle}>

                <div style={logoStyle}>
                    <h1 style={{ margin: 0 }}>
                        Enterprise
                        <br />
                        CRM
                    </h1>

                    <p style={smallText}>
                        Sales Management
                    </p>
                </div>


                <Link
                    to="/dashboard"
                    style={navStyle}
                >
                    📊 Dashboard
                </Link>

                <Link
                    to="/leads"
                    style={activeNavStyle}
                >
                    👥 Leads
                </Link>

                <Link
                    to="/customers"
                    style={navStyle}
                >
                    👤 Customers
                </Link>

                <Link
                    to="/activities"
                    style={navStyle}
                >
                    📋 Activities
                </Link>

                <Link
                    to="/analytics"
                    style={navStyle}
                >
                    📈 Analytics
                </Link>


                <div style={userSectionStyle}>

                    <p style={smallText}>
                        Logged in as
                    </p>

                    <strong>Anusha</strong>

                    <button
                        onClick={() => {
                            localStorage.removeItem("user");
                            window.location.href = "/";
                        }}
                        style={logoutButtonStyle}
                    >
                        🚪 Logout
                    </button>

                </div>

            </aside>


            {/* ==========================================
                MAIN CONTENT
            ========================================== */}

            <main style={mainStyle}>

                {/* HEADER */}

                <div style={headerStyle}>

                    <div>
                        <h1 style={{ margin: 0 }}>
                            Lead Management
                        </h1>

                        <p style={smallText}>
                            Manage and track your sales leads
                        </p>
                    </div>

                    <button
                        onClick={() =>
                            setShowForm(!showForm)
                        }
                        style={primaryButton}
                    >
                        {showForm
                            ? "✕ Close"
                            : "+ Add Lead"}
                    </button>

                </div>


                {/* MESSAGE */}

                {message && (
                    <div style={messageStyle}>
                        {message}

                        <button
                            onClick={() => setMessage("")}
                            style={messageClose}
                        >
                            ✕
                        </button>
                    </div>
                )}


                {/* ==========================================
                    ADD LEAD FORM
                ========================================== */}

                {showForm && (

                    <div style={formCard}>

                        <h2>Add New Lead</h2>

                        <form onSubmit={handleSubmit}>

                            <div style={formGrid}>

                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Lead Name"
                                    required
                                    style={inputStyle}
                                />

                                <input
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Company"
                                    required
                                    style={inputStyle}
                                />

                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email"
                                    required
                                    style={inputStyle}
                                />

                                <input
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Phone"
                                    style={inputStyle}
                                />

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    style={inputStyle}
                                >
                                    <option value="New">
                                        New
                                    </option>

                                    <option value="Contacted">
                                        Contacted
                                    </option>

                                    <option value="Qualified">
                                        Qualified
                                    </option>

                                    <option value="Won">
                                        Won
                                    </option>

                                    <option value="Lost">
                                        Lost
                                    </option>
                                </select>

                                <input
                                    name="dealValue"
                                    type="number"
                                    value={formData.dealValue}
                                    onChange={handleChange}
                                    placeholder="Deal Value"
                                    min="0"
                                    style={inputStyle}
                                />

                            </div>

                            <button
                                type="submit"
                                style={primaryButton}
                            >
                                Save Lead
                            </button>

                        </form>

                    </div>
                )}


                {/* ==========================================
                    SUMMARY CARDS
                ========================================== */}

                <div style={summaryGrid}>

                    <SummaryCard
                        title="Total Leads"
                        value={leads.length}
                        icon="👥"
                    />

                    <SummaryCard
                        title="New"
                        value={
                            leads.filter(
                                lead => lead.status === "New"
                            ).length
                        }
                        icon="🆕"
                    />

                    <SummaryCard
                        title="Qualified"
                        value={
                            leads.filter(
                                lead =>
                                    lead.status === "Qualified"
                            ).length
                        }
                        icon="⭐"
                    />

                    <SummaryCard
                        title="Won"
                        value={
                            leads.filter(
                                lead => lead.status === "Won"
                            ).length
                        }
                        icon="🏆"
                    />

                </div>


                {/* ==========================================
                    LEADS TABLE
                ========================================== */}

                <div style={tableCard}>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "20px"
                        }}
                    >
                        <div>
                            <h2 style={{ margin: 0 }}>
                                All Leads
                            </h2>

                            <p style={smallText}>
                                {leads.length} lead
                                {leads.length !== 1
                                    ? "s"
                                    : ""}
                            </p>
                        </div>

                        <button
                            onClick={fetchLeads}
                            style={refreshButton}
                        >
                            🔄 Refresh
                        </button>
                    </div>


                    {loading ? (

                        <div style={emptyStyle}>
                            Loading leads...
                        </div>

                    ) : leads.length === 0 ? (

                        <div style={emptyStyle}>

                            <div style={{ fontSize: "40px" }}>
                                👥
                            </div>

                            <h3>
                                No leads found
                            </h3>

                            <p style={smallText}>
                                Add your first lead to get started.
                            </p>

                        </div>

                    ) : (

                        <div style={{ overflowX: "auto" }}>

                            <table
                                style={{
                                    width: "100%",
                                    borderCollapse: "collapse"
                                }}
                            >

                                <thead>

                                    <tr>

                                        <th style={thStyle}>
                                            Name
                                        </th>

                                        <th style={thStyle}>
                                            Company
                                        </th>

                                        <th style={thStyle}>
                                            Email
                                        </th>

                                        <th style={thStyle}>
                                            Phone
                                        </th>

                                        <th style={thStyle}>
                                            Status
                                        </th>

                                        <th style={thStyle}>
                                            Deal Value
                                        </th>

                                        <th style={thStyle}>
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {leads.map((lead) => (

                                        <tr key={lead._id}>

                                            <td style={tdStyle}>
                                                <strong>
                                                    {lead.name}
                                                </strong>
                                            </td>

                                            <td style={tdStyle}>
                                                {lead.company}
                                            </td>

                                            <td style={tdStyle}>
                                                {lead.email}
                                            </td>

                                            <td style={tdStyle}>
                                                {lead.phone || "-"}
                                            </td>

                                            <td style={tdStyle}>

                                                <span
                                                    style={{
                                                        ...statusStyle,
                                                        ...getStatusStyle(
                                                            lead.status
                                                        )
                                                    }}
                                                >
                                                    {lead.status}
                                                </span>

                                            </td>

                                            <td style={tdStyle}>
                                                ₹
                                                {Number(
                                                    lead.dealValue || 0
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}
                                            </td>

                                            <td style={tdStyle}>

                                                <button
                                                    onClick={() =>
                                                        deleteLead(
                                                            lead._id
                                                        )
                                                    }
                                                    style={deleteButton}
                                                >
                                                    🗑️
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </main>

        </div>
    );
}


// ==========================================
// SUMMARY CARD
// ==========================================

function SummaryCard({
    title,
    value,
    icon
}) {

    return (
        <div style={summaryCardStyle}>

            <div
                style={{
                    fontSize: "28px",
                    marginBottom: "8px"
                }}
            >
                {icon}
            </div>

            <p style={smallText}>
                {title}
            </p>

            <h2
                style={{
                    margin: 0,
                    fontSize: "28px"
                }}
            >
                {value}
            </h2>

        </div>
    );
}


// ==========================================
// STYLES
// ==========================================

const pageStyle = {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f5f6fa",
    fontFamily: "Arial, sans-serif"
};

const sidebarStyle = {
    width: "240px",
    backgroundColor: "#ffffff",
    borderRight: "1px solid #ddd",
    padding: "25px 15px",
    boxSizing: "border-box",
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0
};

const logoStyle = {
    marginBottom: "35px",
    paddingLeft: "10px"
};

const mainStyle = {
    marginLeft: "240px",
    flex: 1,
    padding: "30px",
    boxSizing: "border-box"
};

const headerStyle = {
    backgroundColor: "#ffffff",
    padding: "25px 30px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px"
};

const navStyle = {
    display: "block",
    textDecoration: "none",
    color: "#333",
    padding: "14px 15px",
    marginBottom: "5px",
    borderRadius: "7px",
    fontWeight: "500"
};

const activeNavStyle = {
    ...navStyle,
    backgroundColor: "#2864e8",
    color: "#ffffff",
    fontWeight: "bold"
};

const userSectionStyle = {
    position: "absolute",
    bottom: "25px",
    left: "15px",
    right: "15px",
    borderTop: "1px solid #ddd",
    padding: "20px 10px 0"
};

const smallText = {
    color: "#777",
    marginTop: "5px"
};

const logoutButtonStyle = {
    width: "100%",
    marginTop: "18px",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#eeeeee",
    cursor: "pointer"
};

const primaryButton = {
    padding: "12px 20px",
    border: "none",
    borderRadius: "7px",
    backgroundColor: "#2864e8",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "bold"
};

const refreshButton = {
    padding: "9px 15px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    backgroundColor: "#ffffff",
    cursor: "pointer"
};

const messageStyle = {
    backgroundColor: "#e8f8ef",
    color: "#16834b",
    padding: "12px 15px",
    borderRadius: "7px",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
};

const messageClose = {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: "#555"
};

const formCard = {
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    marginBottom: "25px"
};

const formGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(2, minmax(0, 1fr))",
    gap: "15px",
    marginBottom: "20px"
};

const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    boxSizing: "border-box",
    fontSize: "14px"
};

const summaryGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(4, minmax(0, 1fr))",
    gap: "20px",
    marginBottom: "25px"
};

const summaryCardStyle = {
    backgroundColor: "#ffffff",
    padding: "22px",
    borderRadius: "10px",
    border: "1px solid #ddd"
};

const tableCard = {
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "10px",
    border: "1px solid #ddd"
};

const thStyle = {
    textAlign: "left",
    padding: "14px 10px",
    borderBottom: "2px solid #eeeeee",
    color: "#555",
    fontSize: "13px"
};

const tdStyle = {
    padding: "15px 10px",
    borderBottom: "1px solid #eeeeee",
    fontSize: "14px"
};

const statusStyle = {
    display: "inline-block",
    padding: "6px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold"
};

const deleteButton = {
    border: "none",
    backgroundColor: "#ffe5e5",
    color: "#c62828",
    padding: "8px 10px",
    borderRadius: "6px",
    cursor: "pointer"
};

const emptyStyle = {
    textAlign: "center",
    padding: "50px 20px",
    color: "#555"
};

export default Leads;