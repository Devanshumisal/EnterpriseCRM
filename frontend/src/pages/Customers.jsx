import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Customers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        company: "",
        email: "",
        phone: "",
        address: "",
        status: "Active",
        totalValue: 0
    });

    // ==========================================
    // FETCH CUSTOMERS
    // ==========================================

    const fetchCustomers = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                "http://127.0.0.1:5001/api/customers"
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error("Failed to fetch customers");
            }

            setCustomers(data);
        } catch (error) {
            console.error("Error fetching customers:", error);
            setMessage("Unable to load customers.");
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]:
                name === "totalValue"
                    ? Number(value)
                    : value
        });
    };

    // ==========================================
    // CREATE CUSTOMER
    // ==========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://127.0.0.1:5001/api/customers",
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
                    data.message || "Failed to create customer"
                );
            }

            setMessage("Customer created successfully!");

            setFormData({
                name: "",
                company: "",
                email: "",
                phone: "",
                address: "",
                status: "Active",
                totalValue: 0
            });

            setShowForm(false);

            fetchCustomers();
        } catch (error) {
            console.error("Error creating customer:", error);
            setMessage(error.message);
        }
    };

    // ==========================================
    // DELETE CUSTOMER
    // ==========================================

    const deleteCustomer = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch(
                `http://127.0.0.1:5001/api/customers/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to delete customer"
                );
            }

            setMessage("Customer deleted successfully!");

            fetchCustomers();
        } catch (error) {
            console.error("Error deleting customer:", error);
            setMessage(error.message);
        }
    };

    // ==========================================
    // STATUS STYLE
    // ==========================================

    const getStatusStyle = (status) => {
        if (status === "Active") {
            return {
                backgroundColor: "#e8f8ef",
                color: "#16834b"
            };
        }

        return {
            backgroundColor: "#ffe5e5",
            color: "#c62828"
        };
    };

    // ==========================================
    // DASHBOARD VALUES
    // ==========================================

    const activeCustomers = customers.filter(
        customer => customer.status === "Active"
    ).length;

    const inactiveCustomers = customers.filter(
        customer => customer.status === "Inactive"
    ).length;

    const totalCustomerValue = customers.reduce(
        (total, customer) =>
            total + Number(customer.totalValue || 0),
        0
    );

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
                    style={navStyle}
                >
                    👥 Leads
                </Link>

                <Link
                    to="/customers"
                    style={activeNavStyle}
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
                            Customer Management
                        </h1>

                        <p style={smallText}>
                            Manage your customers and accounts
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
                            : "+ Add Customer"}
                    </button>

                </div>

                {/* MESSAGE */}

                {message && (
                    <div style={messageStyle}>
                        <span>{message}</span>

                        <button
                            onClick={() => setMessage("")}
                            style={messageClose}
                        >
                            ✕
                        </button>
                    </div>
                )}

                {/* ==========================================
                    ADD CUSTOMER FORM
                ========================================== */}

                {showForm && (
                    <div style={formCard}>

                        <h2>Add New Customer</h2>

                        <form onSubmit={handleSubmit}>

                            <div style={formGrid}>

                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Customer Name"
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

                                <input
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Address"
                                    style={inputStyle}
                                />

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    style={inputStyle}
                                >
                                    <option value="Active">
                                        Active
                                    </option>

                                    <option value="Inactive">
                                        Inactive
                                    </option>
                                </select>

                                <input
                                    name="totalValue"
                                    type="number"
                                    min="0"
                                    value={formData.totalValue}
                                    onChange={handleChange}
                                    placeholder="Total Value"
                                    style={inputStyle}
                                />

                            </div>

                            <button
                                type="submit"
                                style={primaryButton}
                            >
                                Save Customer
                            </button>

                        </form>

                    </div>
                )}

                {/* ==========================================
                    SUMMARY CARDS
                ========================================== */}

                <div style={summaryGrid}>

                    <SummaryCard
                        title="Total Customers"
                        value={customers.length}
                        icon="👤"
                    />

                    <SummaryCard
                        title="Active"
                        value={activeCustomers}
                        icon="🟢"
                    />

                    <SummaryCard
                        title="Inactive"
                        value={inactiveCustomers}
                        icon="🔴"
                    />

                    <SummaryCard
                        title="Total Customer Value"
                        value={`₹${totalCustomerValue.toLocaleString(
                            "en-IN"
                        )}`}
                        icon="💰"
                    />

                </div>

                {/* ==========================================
                    CUSTOMER TABLE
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
                                All Customers
                            </h2>

                            <p style={smallText}>
                                {customers.length} customer
                                {customers.length !== 1
                                    ? "s"
                                    : ""}
                            </p>

                        </div>

                        <button
                            onClick={fetchCustomers}
                            style={refreshButton}
                        >
                            🔄 Refresh
                        </button>

                    </div>

                    {loading ? (

                        <div style={emptyStyle}>
                            Loading customers...
                        </div>

                    ) : customers.length === 0 ? (

                        <div style={emptyStyle}>

                            <div style={{ fontSize: "40px" }}>
                                👤
                            </div>

                            <h3>
                                No customers found
                            </h3>

                            <p style={smallText}>
                                Add your first customer to get started.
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
                                            Address
                                        </th>

                                        <th style={thStyle}>
                                            Status
                                        </th>

                                        <th style={thStyle}>
                                            Total Value
                                        </th>

                                        <th style={thStyle}>
                                            Action
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {customers.map((customer) => (

                                        <tr key={customer._id}>

                                            <td style={tdStyle}>
                                                <strong>
                                                    {customer.name}
                                                </strong>
                                            </td>

                                            <td style={tdStyle}>
                                                {customer.company}
                                            </td>

                                            <td style={tdStyle}>
                                                {customer.email}
                                            </td>

                                            <td style={tdStyle}>
                                                {customer.phone || "-"}
                                            </td>

                                            <td style={tdStyle}>
                                                {customer.address || "-"}
                                            </td>

                                            <td style={tdStyle}>

                                                <span
                                                    style={{
                                                        ...statusStyle,
                                                        ...getStatusStyle(
                                                            customer.status
                                                        )
                                                    }}
                                                >
                                                    {customer.status}
                                                </span>

                                            </td>

                                            <td style={tdStyle}>
                                                ₹
                                                {Number(
                                                    customer.totalValue || 0
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}
                                            </td>

                                            <td style={tdStyle}>

                                                <button
                                                    onClick={() =>
                                                        deleteCustomer(
                                                            customer._id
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
                    fontSize: "25px"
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

export default Customers;