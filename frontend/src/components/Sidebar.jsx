import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const handleLogout = () => {

        localStorage.removeItem("user");

        navigate("/");

    };

    const linkStyle = ({ isActive }) => ({
        display: "block",
        padding: "12px 15px",
        marginBottom: "8px",
        borderRadius: "6px",
        textDecoration: "none",
        color: isActive ? "white" : "#333",
        backgroundColor: isActive
            ? "#2563eb"
            : "transparent",
        fontWeight: isActive ? "600" : "400"
    });


    return (

        <aside
            style={{
                width: "230px",
                minHeight: "100vh",
                backgroundColor: "white",
                borderRight: "1px solid #ddd",
                padding: "25px 15px",
                boxSizing: "border-box",
                position: "fixed",
                left: 0,
                top: 0
            }}
        >

            {/* LOGO */}

            <div
                style={{
                    padding: "0 10px",
                    marginBottom: "35px"
                }}
            >

                <h2 style={{ margin: 0 }}>
                    Enterprise CRM
                </h2>

                <p
                    style={{
                        marginTop: "5px",
                        color: "#777",
                        fontSize: "13px"
                    }}
                >
                    Sales Management
                </p>

            </div>


            {/* NAVIGATION */}

            <nav>

                <NavLink
                    to="/dashboard"
                    style={linkStyle}
                >
                    📊 Dashboard
                </NavLink>


                <NavLink
                    to="/leads"
                    style={linkStyle}
                >
                    👥 Leads
                </NavLink>


                <div
                    style={{
                        padding: "12px 15px",
                        marginBottom: "8px",
                        color: "#999",
                        cursor: "not-allowed"
                    }}
                >
                    👤 Customers
                </div>


                <div
                    style={{
                        padding: "12px 15px",
                        marginBottom: "8px",
                        color: "#999",
                        cursor: "not-allowed"
                    }}
                >
                    📈 Analytics
                </div>


                <div
                    style={{
                        padding: "12px 15px",
                        marginBottom: "8px",
                        color: "#999",
                        cursor: "not-allowed"
                    }}
                >
                    ⚙️ Settings
                </div>

            </nav>


            {/* USER / LOGOUT */}

            <div
                style={{
                    position: "absolute",
                    bottom: "25px",
                    left: "15px",
                    right: "15px",
                    borderTop: "1px solid #ddd",
                    paddingTop: "20px"
                }}
            >

                <p
                    style={{
                        margin: "0 0 10px",
                        fontSize: "14px"
                    }}
                >
                    Logged in as
                </p>

                <strong>
                    {user?.name || "User"}
                </strong>


                <button
                    onClick={handleLogout}
                    style={{
                        display: "block",
                        width: "100%",
                        marginTop: "15px",
                        padding: "10px",
                        cursor: "pointer"
                    }}
                >
                    🚪 Logout
                </button>

            </div>

        </aside>

    );
}

export default Sidebar;