import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Analytics() {
    const [leads, setLeads] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            setLoading(true);

            const [leadsResponse, customersResponse] =
                await Promise.all([
                    fetch("http://127.0.0.1:5001/api/leads"),
                    fetch("http://127.0.0.1:5001/api/customers")
                ]);

            const leadsData = await leadsResponse.json();
            const customersData = await customersResponse.json();

            if (!leadsResponse.ok || !customersResponse.ok) {
                throw new Error("Failed to fetch analytics data");
            }

            setLeads(leadsData);
            setCustomers(customersData);

        } catch (error) {
            console.error("Analytics error:", error);
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    // ==========================================
    // LEAD STATISTICS
    // ==========================================

    const totalLeads = leads.length;

    const newLeads = leads.filter(
        lead => lead.status === "New"
    ).length;

    const contactedLeads = leads.filter(
        lead => lead.status === "Contacted"
    ).length;

    const qualifiedLeads = leads.filter(
        lead => lead.status === "Qualified"
    ).length;

    const wonLeads = leads.filter(
        lead => lead.status === "Won"
    ).length;

    const lostLeads = leads.filter(
        lead => lead.status === "Lost"
    ).length;

    // ==========================================
    // CUSTOMER STATISTICS
    // ==========================================

    const totalCustomers = customers.length;

    const activeCustomers = customers.filter(
        customer => customer.status === "Active"
    ).length;

    const inactiveCustomers = customers.filter(
        customer => customer.status === "Inactive"
    ).length;

    // ==========================================
    // DEAL VALUES
    // ==========================================

    const totalDealValue = leads.reduce(
        (total, lead) =>
            total + Number(lead.dealValue || 0),
        0
    );

    const wonDealValue = leads
        .filter(lead => lead.status === "Won")
        .reduce(
            (total, lead) =>
                total + Number(lead.dealValue || 0),
            0
        );

    const lostDealValue = leads
        .filter(lead => lead.status === "Lost")
        .reduce(
            (total, lead) =>
                total + Number(lead.dealValue || 0),
            0
        );

    // ==========================================
    // CONVERSION RATE
    // ==========================================

    const conversionRate =
        totalLeads > 0
            ? ((wonLeads / totalLeads) * 100).toFixed(1)
            : "0.0";

    // ==========================================
    // FORMAT CURRENCY
    // ==========================================

    const formatCurrency = (value) => {
        return `₹${Number(value).toLocaleString("en-IN")}`;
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
                    style={navStyle}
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
                    style={activeNavStyle}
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
                            Sales Analytics
                        </h1>

                        <p style={smallText}>
                            Analyze your sales performance
                        </p>

                    </div>

                    <button
                        onClick={fetchData}
                        style={refreshButton}
                    >
                        🔄 Refresh Data
                    </button>

                </div>


                {loading ? (

                    <div style={loadingStyle}>
                        Loading analytics...
                    </div>

                ) : (

                    <>

                        {/* ==========================================
                            TOP STATISTICS
                        ========================================== */}

                        <div style={statsGrid}>

                            <StatCard
                                title="Total Leads"
                                value={totalLeads}
                                icon="👥"
                            />

                            <StatCard
                                title="Total Customers"
                                value={totalCustomers}
                                icon="👤"
                            />

                            <StatCard
                                title="Total Deal Value"
                                value={formatCurrency(totalDealValue)}
                                icon="💰"
                            />

                            <StatCard
                                title="Conversion Rate"
                                value={`${conversionRate}%`}
                                icon="📈"
                            />

                        </div>


                        {/* ==========================================
                            LEAD PIPELINE
                        ========================================== */}

                        <div style={cardStyle}>

                            <h2>
                                Lead Pipeline
                            </h2>

                            <p style={smallText}>
                                Current distribution of leads
                            </p>

                            <PipelineRow
                                label="New"
                                value={newLeads}
                                total={totalLeads}
                                icon="🆕"
                            />

                            <PipelineRow
                                label="Contacted"
                                value={contactedLeads}
                                total={totalLeads}
                                icon="📞"
                            />

                            <PipelineRow
                                label="Qualified"
                                value={qualifiedLeads}
                                total={totalLeads}
                                icon="⭐"
                            />

                            <PipelineRow
                                label="Won"
                                value={wonLeads}
                                total={totalLeads}
                                icon="🏆"
                            />

                            <PipelineRow
                                label="Lost"
                                value={lostLeads}
                                total={totalLeads}
                                icon="❌"
                            />

                        </div>


                        {/* ==========================================
                            TWO COLUMN SECTION
                        ========================================== */}

                        <div style={twoColumnGrid}>

                            {/* DEAL PERFORMANCE */}

                            <div style={cardStyle}>

                                <h2>
                                    Deal Performance
                                </h2>

                                <div style={performanceItem}>

                                    <span>
                                        Total Pipeline
                                    </span>

                                    <strong>
                                        {formatCurrency(
                                            totalDealValue
                                        )}
                                    </strong>

                                </div>

                                <div style={performanceItem}>

                                    <span>
                                        Won Deals
                                    </span>

                                    <strong style={{
                                        color: "#16834b"
                                    }}>
                                        {formatCurrency(
                                            wonDealValue
                                        )}
                                    </strong>

                                </div>

                                <div style={performanceItem}>

                                    <span>
                                        Lost Deals
                                    </span>

                                    <strong style={{
                                        color: "#c62828"
                                    }}>
                                        {formatCurrency(
                                            lostDealValue
                                        )}
                                    </strong>

                                </div>

                            </div>


                            {/* CUSTOMER OVERVIEW */}

                            <div style={cardStyle}>

                                <h2>
                                    Customer Overview
                                </h2>

                                <div style={customerStat}>

                                    <div>
                                        🟢
                                    </div>

                                    <div>

                                        <strong>
                                            {activeCustomers}
                                        </strong>

                                        <p style={smallText}>
                                            Active Customers
                                        </p>

                                    </div>

                                </div>

                                <div style={customerStat}>

                                    <div>
                                        🔴
                                    </div>

                                    <div>

                                        <strong>
                                            {inactiveCustomers}
                                        </strong>

                                        <p style={smallText}>
                                            Inactive Customers
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* ==========================================
                            PERFORMANCE SUMMARY
                        ========================================== */}

                        <div style={cardStyle}>

                            <h2>
                                Performance Summary
                            </h2>

                            <div style={summaryGrid}>

                                <SummaryItem
                                    label="Lead Win Rate"
                                    value={`${conversionRate}%`}
                                />

                                <SummaryItem
                                    label="Won Leads"
                                    value={wonLeads}
                                />

                                <SummaryItem
                                    label="Lost Leads"
                                    value={lostLeads}
                                />

                                <SummaryItem
                                    label="Active Customers"
                                    value={activeCustomers}
                                />

                            </div>

                        </div>

                    </>

                )}

            </main>

        </div>
    );
}


// ==========================================
// STAT CARD
// ==========================================

function StatCard({
    title,
    value,
    icon
}) {

    return (
        <div style={statCardStyle}>

            <div style={{
                fontSize: "30px",
                marginBottom: "10px"
            }}>
                {icon}
            </div>

            <p style={smallText}>
                {title}
            </p>

            <h2 style={{
                margin: 0,
                fontSize: "27px"
            }}>
                {value}
            </h2>

        </div>
    );
}


// ==========================================
// PIPELINE ROW
// ==========================================

function PipelineRow({
    label,
    value,
    total,
    icon
}) {

    const percentage =
        total > 0
            ? (value / total) * 100
            : 0;

    return (
        <div style={{
            marginTop: "22px"
        }}>

            <div style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px"
            }}>

                <span>
                    {icon} {label}
                </span>

                <strong>
                    {value}
                </strong>

            </div>

            <div style={progressBackground}>

                <div
                    style={{
                        ...progressBar,
                        width: `${percentage}%`
                    }}
                />

            </div>

        </div>
    );
}


// ==========================================
// SUMMARY ITEM
// ==========================================

function SummaryItem({
    label,
    value
}) {

    return (
        <div style={summaryItemStyle}>

            <p style={smallText}>
                {label}
            </p>

            <h2 style={{ margin: 0 }}>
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

const refreshButton = {
    padding: "11px 17px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    backgroundColor: "#ffffff",
    cursor: "pointer",
    fontWeight: "500"
};

const statsGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(4, minmax(0, 1fr))",
    gap: "20px",
    marginBottom: "25px"
};

const statCardStyle = {
    backgroundColor: "#ffffff",
    padding: "22px",
    borderRadius: "10px",
    border: "1px solid #ddd"
};

const cardStyle = {
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    marginBottom: "25px"
};

const progressBackground = {
    width: "100%",
    height: "9px",
    backgroundColor: "#eeeeee",
    borderRadius: "10px",
    overflow: "hidden"
};

const progressBar = {
    height: "100%",
    backgroundColor: "#2864e8",
    borderRadius: "10px",
    transition: "width 0.4s ease"
};

const twoColumnGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(2, minmax(0, 1fr))",
    gap: "25px"
};

const performanceItem = {
    display: "flex",
    justifyContent: "space-between",
    padding: "18px 0",
    borderBottom: "1px solid #eeeeee"
};

const customerStat = {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "15px 0",
    borderBottom: "1px solid #eeeeee"
};

const summaryGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(4, minmax(0, 1fr))",
    gap: "20px"
};

const summaryItemStyle = {
    backgroundColor: "#f5f6fa",
    padding: "18px",
    borderRadius: "8px"
};

const loadingStyle = {
    backgroundColor: "#ffffff",
    padding: "60px",
    textAlign: "center",
    borderRadius: "10px",
    border: "1px solid #ddd"
};

export default Analytics;