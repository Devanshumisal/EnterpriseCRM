import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
    const navigate = useNavigate();

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH DASHBOARD DATA
    // ==========================================

    const fetchDashboardStats = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                "http://127.0.0.1:5001/api/dashboard"
            );

            const data = await response.json();

            if (response.ok) {
                setStats(data);
            } else {
                setError(
                    data.message || "Unable to load dashboard"
                );
            }

        } catch (error) {
            console.error("Dashboard error:", error);
            setError("Unable to connect to server");
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchDashboardStats();
    }, []);

    // ==========================================
    // LOGOUT
    // ==========================================

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");

        navigate("/");
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div style={loadingPage}>
                <div style={loadingCard}>
                    <div style={loadingIcon}>📊</div>
                    <h2>Loading Dashboard...</h2>
                    <p>Fetching your latest CRM data</p>
                </div>
            </div>
        );
    }

    // ==========================================
    // ERROR
    // ==========================================

    if (error) {
        return (
            <div style={loadingPage}>
                <div style={errorCard}>
                    <div style={errorIcon}>⚠️</div>

                    <h2>Dashboard Error</h2>

                    <p>{error}</p>

                    <button
                        onClick={fetchDashboardStats}
                        style={primaryButton}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={pageStyle}>

            {/* ==========================================
                SIDEBAR
            ========================================== */}

            <aside style={sidebarStyle}>

                {/* LOGO */}

                <div style={logoContainer}>

                    <div style={logoBox}>
                        CRM
                    </div>

                    <div>
                        <h1 style={logoTitle}>
                            Enterprise
                        </h1>

                        <p style={logoSubtitle}>
                            Sales Management
                        </p>
                    </div>

                </div>


                {/* NAVIGATION */}

                <nav>

                    <p style={sectionTitle}>
                        MAIN MENU
                    </p>

                    <Link
                        to="/dashboard"
                        style={activeNavStyle}
                    >
                        <span>📊</span>
                        Dashboard
                    </Link>

                    <Link
                        to="/leads"
                        style={navStyle}
                    >
                        <span>👥</span>
                        Leads
                    </Link>

                    <Link
                        to="/customers"
                        style={navStyle}
                    >
                        <span>👤</span>
                        Customers
                    </Link>

                    <Link
                        to="/activities"
                        style={navStyle}
                    >
                        <span>📋</span>
                        Activities
                    </Link>

                    <p style={{
                        ...sectionTitle,
                        marginTop: "25px"
                    }}>
                        INSIGHTS
                    </p>

                    <Link
                        to="/analytics"
                        style={navStyle}
                    >
                        <span>📈</span>
                        Analytics
                    </Link>

                    <div style={disabledNavStyle}>
                        <span>⚙️</span>
                        Settings
                    </div>

                </nav>


                {/* USER SECTION */}

                <div style={userSection}>

                    <div style={userAvatar}>
                        A
                    </div>

                    <div style={{ flex: 1 }}>
                        <p style={userName}>
                            Anusha
                        </p>

                        <p style={userRole}>
                            Administrator
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        style={logoutIconButton}
                        title="Logout"
                    >
                        ↪
                    </button>

                </div>

            </aside>


            {/* ==========================================
                MAIN
            ========================================== */}

            <main style={mainStyle}>

                {/* TOP HEADER */}

                <header style={topHeader}>

                    <div>

                        <p style={breadcrumb}>
                            Home / Dashboard
                        </p>

                        <h1 style={pageTitle}>
                            Dashboard
                        </h1>

                    </div>

                    <div style={headerRight}>

                        <button
                            onClick={fetchDashboardStats}
                            style={refreshButton}
                        >
                            ↻ Refresh
                        </button>

                        <div style={welcomeBox}>
                            <span style={welcomeIcon}>
                                👋
                            </span>

                            <div>
                                <span style={welcomeSmall}>
                                    Welcome back
                                </span>

                                <strong>
                                    Anusha
                                </strong>
                            </div>
                        </div>

                    </div>

                </header>


                {/* ==========================================
                    STATISTICS
                ========================================== */}

                <div style={statsGrid}>

                    <StatCard
                        icon="👥"
                        title="Total Leads"
                        value={stats.leads.total}
                        subtitle="All leads"
                        iconBackground="#eaf1ff"
                    />

                    <StatCard
                        icon="✨"
                        title="New Leads"
                        value={stats.leads.new}
                        subtitle="Recently added"
                        iconBackground="#fff4e5"
                    />

                    <StatCard
                        icon="🎯"
                        title="Qualified Leads"
                        value={stats.leads.qualified}
                        subtitle="Ready to convert"
                        iconBackground="#eee9ff"
                    />

                    <StatCard
                        icon="🏆"
                        title="Won Deals"
                        value={stats.leads.won}
                        subtitle="Successfully closed"
                        iconBackground="#e7f8ef"
                    />

                </div>


                {/* ==========================================
                    SECOND ROW
                ========================================== */}

                <div style={statsGrid}>

                    <StatCard
                        icon="📞"
                        title="Contacted"
                        value={stats.leads.contacted}
                        subtitle="Leads contacted"
                        iconBackground="#eaf8ff"
                    />

                    <StatCard
                        icon="❌"
                        title="Lost Leads"
                        value={stats.leads.lost}
                        subtitle="Closed as lost"
                        iconBackground="#ffecec"
                    />

                    <StatCard
                        icon="👤"
                        title="Customers"
                        value={stats.customers.total}
                        subtitle={`${stats.customers.active} active customers`}
                        iconBackground="#f0ecff"
                    />

                    <StatCard
                        icon="💰"
                        title="Deal Value"
                        value={`₹${stats.totalDealValue.toLocaleString(
                            "en-IN"
                        )}`}
                        subtitle="Total pipeline value"
                        iconBackground="#fff5df"
                    />

                </div>


                {/* ==========================================
                    MAIN CONTENT GRID
                ========================================== */}

                <div style={contentGrid}>

                    {/* SALES PIPELINE */}

                    <div style={largeCard}>

                        <div style={cardHeader}>

                            <div>
                                <h2 style={cardTitle}>
                                    Sales Pipeline
                                </h2>

                                <p style={cardSubtitle}>
                                    Overview of your current sales stages
                                </p>
                            </div>

                            <Link
                                to="/leads"
                                style={viewButton}
                            >
                                Manage Leads →
                            </Link>

                        </div>


                        <div style={pipelineGrid}>

                            <PipelineCard
                                title="New"
                                value={stats.leads.new}
                                icon="🆕"
                                background="#eef4ff"
                            />

                            <PipelineCard
                                title="Contacted"
                                value={stats.leads.contacted}
                                icon="📞"
                                background="#eefbff"
                            />

                            <PipelineCard
                                title="Qualified"
                                value={stats.leads.qualified}
                                icon="🎯"
                                background="#f4efff"
                            />

                            <PipelineCard
                                title="Won"
                                value={stats.leads.won}
                                icon="🏆"
                                background="#ecfaf2"
                            />

                            <PipelineCard
                                title="Lost"
                                value={stats.leads.lost}
                                icon="❌"
                                background="#fff0f0"
                            />

                        </div>

                    </div>


                    {/* CUSTOMER OVERVIEW */}

                    <div style={customerCard}>

                        <div style={cardHeader}>

                            <div>
                                <h2 style={cardTitle}>
                                    Customers
                                </h2>

                                <p style={cardSubtitle}>
                                    Customer overview
                                </p>
                            </div>

                            <Link
                                to="/customers"
                                style={smallLink}
                            >
                                View →
                            </Link>

                        </div>


                        <div style={customerTotal}>
                            {stats.customers.total}
                        </div>

                        <p style={customerLabel}>
                            Total Customers
                        </p>


                        <div style={customerStatus}>

                            <div style={statusItem}>

                                <div style={greenDot}></div>

                                <div>
                                    <strong>
                                        {stats.customers.active}
                                    </strong>

                                    <span>
                                        Active
                                    </span>
                                </div>

                            </div>


                            <div style={statusItem}>

                                <div style={redDot}></div>

                                <div>
                                    <strong>
                                        {stats.customers.inactive}
                                    </strong>

                                    <span>
                                        Inactive
                                    </span>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* ==========================================
                    QUICK ACTIONS
                ========================================== */}

                <div style={largeCard}>

                    <div style={cardHeader}>

                        <div>
                            <h2 style={cardTitle}>
                                Quick Actions
                            </h2>

                            <p style={cardSubtitle}>
                                Quickly access important CRM features
                            </p>
                        </div>

                    </div>


                    <div style={quickActions}>

                        <Link
                            to="/leads"
                            style={quickAction}
                        >
                            <span style={quickIcon}>
                                👥
                            </span>

                            <div>
                                <strong>
                                    Manage Leads
                                </strong>

                                <p>
                                    Add and update leads
                                </p>
                            </div>

                            <span>
                                →
                            </span>
                        </Link>


                        <Link
                            to="/customers"
                            style={quickAction}
                        >
                            <span style={quickIcon}>
                                👤
                            </span>

                            <div>
                                <strong>
                                    Manage Customers
                                </strong>

                                <p>
                                    View customer accounts
                                </p>
                            </div>

                            <span>
                                →
                            </span>
                        </Link>


                        <Link
                            to="/activities"
                            style={quickAction}
                        >
                            <span style={quickIcon}>
                                📋
                            </span>

                            <div>
                                <strong>
                                    Activity Logs
                                </strong>

                                <p>
                                    Track calls and meetings
                                </p>
                            </div>

                            <span>
                                →
                            </span>
                        </Link>


                        <Link
                            to="/analytics"
                            style={quickAction}
                        >
                            <span style={quickIcon}>
                                📈
                            </span>

                            <div>
                                <strong>
                                    View Analytics
                                </strong>

                                <p>
                                    Analyze sales performance
                                </p>
                            </div>

                            <span>
                                →
                            </span>
                        </Link>

                    </div>

                </div>


                {/* FOOTER */}

                <footer style={footer}>
                    Enterprise CRM • Sales Management System
                </footer>

            </main>

        </div>
    );
}


// ==========================================
// STAT CARD
// ==========================================

function StatCard({
    icon,
    title,
    value,
    subtitle,
    iconBackground
}) {
    return (
        <div style={statCard}>

            <div
                style={{
                    ...statIcon,
                    backgroundColor: iconBackground
                }}
            >
                {icon}
            </div>

            <div style={{ flex: 1 }}>

                <p style={statTitle}>
                    {title}
                </p>

                <h2 style={statValue}>
                    {value}
                </h2>

                <p style={statSubtitle}>
                    {subtitle}
                </p>

            </div>

        </div>
    );
}


// ==========================================
// PIPELINE CARD
// ==========================================

function PipelineCard({
    title,
    value,
    icon,
    background
}) {
    return (
        <div
            style={{
                ...pipelineCard,
                backgroundColor: background
            }}
        >

            <div style={pipelineIcon}>
                {icon}
            </div>

            <p style={pipelineTitle}>
                {title}
            </p>

            <h3 style={pipelineValue}>
                {value}
            </h3>

            <span style={pipelineLeads}>
                {value === 1 ? "lead" : "leads"}
            </span>

        </div>
    );
}


// ==========================================
// PAGE STYLES
// ==========================================

const pageStyle = {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f4f6fb",
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
    color: "#1f2937"
};


// ==========================================
// SIDEBAR
// ==========================================

const sidebarStyle = {
    width: "250px",
    backgroundColor: "#ffffff",
    borderRight: "1px solid #e5e7eb",
    padding: "25px 15px",
    boxSizing: "border-box",
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0,
    zIndex: 10
};

const logoContainer = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "0 10px",
    marginBottom: "38px"
};

const logoBox = {
    width: "42px",
    height: "42px",
    borderRadius: "10px",
    backgroundColor: "#2864e8",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "800",
    fontSize: "13px"
};

const logoTitle = {
    margin: 0,
    fontSize: "19px",
    fontWeight: "700"
};

const logoSubtitle = {
    margin: "3px 0 0",
    fontSize: "11px",
    color: "#8a93a5"
};

const sectionTitle = {
    fontSize: "10px",
    fontWeight: "700",
    color: "#9aa2b1",
    letterSpacing: "1px",
    paddingLeft: "14px",
    marginBottom: "8px"
};

const navStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textDecoration: "none",
    color: "#4b5563",
    padding: "12px 14px",
    marginBottom: "4px",
    borderRadius: "8px",
    fontWeight: "500",
    fontSize: "14px"
};

const activeNavStyle = {
    ...navStyle,
    backgroundColor: "#2864e8",
    color: "#ffffff",
    fontWeight: "600"
};

const disabledNavStyle = {
    ...navStyle,
    color: "#a0a7b4",
    cursor: "default"
};


// ==========================================
// USER
// ==========================================

const userSection = {
    position: "absolute",
    bottom: "20px",
    left: "15px",
    right: "15px",
    borderTop: "1px solid #e5e7eb",
    padding: "18px 8px 0",
    display: "flex",
    alignItems: "center",
    gap: "10px"
};

const userAvatar = {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    backgroundColor: "#2864e8",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700"
};

const userName = {
    margin: 0,
    fontSize: "13px",
    fontWeight: "600"
};

const userRole = {
    margin: "3px 0 0",
    fontSize: "11px",
    color: "#8a93a5"
};

const logoutIconButton = {
    border: "none",
    backgroundColor: "#f3f4f6",
    width: "32px",
    height: "32px",
    borderRadius: "7px",
    cursor: "pointer",
    fontSize: "17px",
    color: "#555"
};


// ==========================================
// MAIN
// ==========================================

const mainStyle = {
    marginLeft: "250px",
    flex: 1,
    padding: "28px 32px",
    boxSizing: "border-box",
    minWidth: 0
};

const topHeader = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "28px"
};

const breadcrumb = {
    margin: "0 0 5px",
    fontSize: "12px",
    color: "#929aaa"
};

const pageTitle = {
    margin: 0,
    fontSize: "28px",
    fontWeight: "700",
    color: "#172033"
};

const headerRight = {
    display: "flex",
    alignItems: "center",
    gap: "15px"
};

const refreshButton = {
    padding: "10px 16px",
    border: "1px solid #dfe3ea",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    cursor: "pointer",
    fontWeight: "500",
    color: "#4b5563"
};

const welcomeBox = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    paddingLeft: "15px",
    borderLeft: "1px solid #e1e4ea"
};

const welcomeIcon = {
    fontSize: "22px"
};

const welcomeSmall = {
    display: "block",
    color: "#8a93a5",
    fontSize: "11px",
    marginBottom: "2px"
};


// ==========================================
// STATISTICS
// ==========================================

const statsGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(4, minmax(0, 1fr))",
    gap: "18px",
    marginBottom: "18px"
};

const statCard = {
    backgroundColor: "#ffffff",
    border: "1px solid #e6e9ef",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    alignItems: "flex-start",
    gap: "15px",
    boxSizing: "border-box",
    boxShadow: "0 2px 8px rgba(20, 35, 60, 0.03)"
};

const statIcon = {
    width: "45px",
    height: "45px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "21px",
    flexShrink: 0
};

const statTitle = {
    margin: "0 0 5px",
    color: "#70798a",
    fontSize: "12px",
    fontWeight: "500"
};

const statValue = {
    margin: 0,
    fontSize: "25px",
    color: "#182033"
};

const statSubtitle = {
    margin: "5px 0 0",
    color: "#9aa2b1",
    fontSize: "11px"
};


// ==========================================
// CONTENT
// ==========================================

const contentGrid = {
    display: "grid",
    gridTemplateColumns:
        "minmax(0, 2fr) minmax(280px, 1fr)",
    gap: "20px",
    marginBottom: "20px"
};

const largeCard = {
    backgroundColor: "#ffffff",
    border: "1px solid #e6e9ef",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 2px 8px rgba(20, 35, 60, 0.03)",
    marginBottom: "20px"
};

const customerCard = {
    ...largeCard,
    marginBottom: 0
};

const cardHeader = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "22px"
};

const cardTitle = {
    margin: 0,
    fontSize: "17px",
    color: "#1c2536"
};

const cardSubtitle = {
    margin: "5px 0 0",
    color: "#8a93a5",
    fontSize: "12px"
};

const viewButton = {
    textDecoration: "none",
    color: "#2864e8",
    fontSize: "12px",
    fontWeight: "600",
    padding: "8px 12px",
    backgroundColor: "#eef4ff",
    borderRadius: "7px"
};

const smallLink = {
    color: "#2864e8",
    textDecoration: "none",
    fontSize: "12px",
    fontWeight: "600"
};


// ==========================================
// PIPELINE
// ==========================================

const pipelineGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(5, minmax(0, 1fr))",
    gap: "12px"
};

const pipelineCard = {
    padding: "18px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(0,0,0,0.04)"
};

const pipelineIcon = {
    fontSize: "20px",
    marginBottom: "10px"
};

const pipelineTitle = {
    margin: 0,
    fontSize: "12px",
    color: "#6b7280"
};

const pipelineValue = {
    margin: "6px 0 0",
    fontSize: "23px",
    color: "#172033"
};

const pipelineLeads = {
    color: "#929aaa",
    fontSize: "10px"
};


// ==========================================
// CUSTOMER
// ==========================================

const customerTotal = {
    fontSize: "42px",
    fontWeight: "700",
    color: "#182033",
    marginTop: "8px"
};

const customerLabel = {
    color: "#8a93a5",
    fontSize: "12px",
    marginTop: "0"
};

const customerStatus = {
    marginTop: "22px",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px"
};

const statusItem = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px",
    backgroundColor: "#f8f9fb",
    borderRadius: "8px"
};

const greenDot = {
    width: "9px",
    height: "9px",
    borderRadius: "50%",
    backgroundColor: "#22a866"
};

const redDot = {
    width: "9px",
    height: "9px",
    borderRadius: "50%",
    backgroundColor: "#e05252"
};

const quickActions = {
    display: "grid",
    gridTemplateColumns:
        "repeat(4, minmax(0, 1fr))",
    gap: "12px"
};

const quickAction = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px",
    border: "1px solid #e6e9ef",
    borderRadius: "9px",
    textDecoration: "none",
    color: "#1f2937",
    backgroundColor: "#fafbfc"
};

const quickIcon = {
    fontSize: "20px"
};

const footer = {
    textAlign: "center",
    color: "#9aa2b1",
    fontSize: "11px",
    padding: "5px 0 15px"
};


// ==========================================
// LOADING / ERROR
// ==========================================

const loadingPage = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f4f6fb",
    fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif"
};

const loadingCard = {
    backgroundColor: "#ffffff",
    padding: "45px 60px",
    borderRadius: "14px",
    textAlign: "center",
    border: "1px solid #e6e9ef"
};

const loadingIcon = {
    fontSize: "45px",
    marginBottom: "10px"
};

const errorCard = {
    backgroundColor: "#ffffff",
    padding: "45px 60px",
    borderRadius: "14px",
    textAlign: "center",
    border: "1px solid #f0d0d0"
};

const errorIcon = {
    fontSize: "45px",
    marginBottom: "10px"
};

const primaryButton = {
    padding: "11px 22px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#2864e8",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "600",
    marginTop: "10px"
};

export default Dashboard;