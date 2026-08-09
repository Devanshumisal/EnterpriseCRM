import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Activities() {
    const [activities, setActivities] = useState([]);
    const [customers, setCustomers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");

    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        type: "Call",
        title: "",
        description: "",
        customerId: "",
        createdBy: "Anusha"
    });

    // ==========================================
    // FETCH ACTIVITIES
    // ==========================================

    const fetchActivities = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                "http://127.0.0.1:5001/api/activities"
            );

            const data = await response.json();

            if (response.ok) {
                setActivities(data);
                setError("");
            } else {
                setError(
                    data.message ||
                    "Unable to fetch activities"
                );
            }

        } catch (error) {
            console.error(
                "Error fetching activities:",
                error
            );

            setError(
                "Unable to connect to server"
            );
        }

        setLoading(false);
    };


    // ==========================================
    // FETCH CUSTOMERS
    // ==========================================

    const fetchCustomers = async () => {
        try {
            const response = await fetch(
                "http://127.0.0.1:5001/api/customers"
            );

            const data = await response.json();

            if (response.ok) {
                setCustomers(data);
            }

        } catch (error) {
            console.error(
                "Error fetching customers:",
                error
            );
        }
    };


    useEffect(() => {
        fetchActivities();
        fetchCustomers();
    }, []);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };


    // ==========================================
    // OPEN FORM
    // ==========================================

    const openForm = () => {

        setFormData({
            type: "Call",
            title: "",
            description: "",
            customerId: "",
            createdBy: "Anusha"
        });

        setShowForm(true);
    };


    // ==========================================
    // ADD ACTIVITY
    // ==========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.customerId) {
            alert(
                "Please select a customer."
            );
            return;
        }

        try {

            const response = await fetch(
                "http://127.0.0.1:5001/api/activities",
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
                alert(
                    data.message ||
                    "Unable to create activity"
                );
                return;
            }

            alert(
                "Activity added successfully!"
            );

            setShowForm(false);

            fetchActivities();

        } catch (error) {

            console.error(
                "Create activity error:",
                error
            );

            alert(
                "Unable to connect to server"
            );
        }
    };


    // ==========================================
    // DELETE ACTIVITY
    // ==========================================

    const deleteActivity = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this activity?"
            );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await fetch(
                `http://127.0.0.1:5001/api/activities/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(
                    data.message ||
                    "Unable to delete activity"
                );
                return;
            }

            alert(
                "Activity deleted successfully!"
            );

            fetchActivities();

        } catch (error) {

            console.error(
                "Delete activity error:",
                error
            );

            alert(
                "Unable to connect to server"
            );
        }
    };


    // ==========================================
    // FILTER ACTIVITIES
    // ==========================================

    const filteredActivities =
        activities.filter((activity) => {

            const searchText =
                search.toLowerCase();

            const customerName =
                activity.customerId?.name ||
                "";

            const matchesSearch =
                activity.title
                    ?.toLowerCase()
                    .includes(searchText) ||
                activity.description
                    ?.toLowerCase()
                    .includes(searchText) ||
                customerName
                    .toLowerCase()
                    .includes(searchText);

            const matchesType =
                typeFilter === "All" ||
                activity.type === typeFilter;

            return (
                matchesSearch &&
                matchesType
            );
        });


    // ==========================================
    // ACTIVITY ICON
    // ==========================================

    const getActivityIcon = (type) => {

        if (type === "Call") {
            return "📞";
        }

        if (type === "Email") {
            return "📧";
        }

        if (type === "Meeting") {
            return "🤝";
        }

        if (type === "Note") {
            return "📝";
        }

        return "📋";
    };


    // ==========================================
    // ACTIVITY STYLE
    // ==========================================

    const getTypeStyle = (type) => {

        const styles = {
            Call: {
                backgroundColor: "#e8f0ff",
                color: "#2864e8"
            },

            Email: {
                backgroundColor: "#fff4db",
                color: "#a66a00"
            },

            Meeting: {
                backgroundColor: "#e7f8ed",
                color: "#16833d"
            },

            Note: {
                backgroundColor: "#f0e8ff",
                color: "#7540b5"
            }
        };

        return {
            ...(
                styles[type] || {
                    backgroundColor: "#eeeeee",
                    color: "#555"
                }
            ),
            padding: "6px 12px",
            borderRadius: "20px",
            fontSize: "13px",
            fontWeight: "bold",
            display: "inline-block"
        };
    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div
                style={{
                    padding: "50px",
                    fontFamily: "Arial"
                }}
            >
                <h2>
                    Loading Activity Logs...
                </h2>
            </div>
        );
    }


    // ==========================================
    // PAGE
    // ==========================================

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "#f5f6fa",
                fontFamily:
                    "Arial, sans-serif"
            }}
        >

            {/* HEADER */}

            <header
                style={{
                    backgroundColor: "#ffffff",
                    borderBottom:
                        "1px solid #ddd",
                    padding:
                        "20px 35px",
                    display: "flex",
                    justifyContent:
                        "space-between",
                    alignItems:
                        "center"
                }}
            >

                <div>

                    <h1
                        style={{
                            margin: 0
                        }}
                    >
                        Enterprise CRM
                    </h1>

                    <p
                        style={{
                            margin:
                                "5px 0 0",
                            color: "#777"
                        }}
                    >
                        Activity Management
                    </p>

                </div>


                <div>

                    <Link
                        to="/dashboard"
                        style={{
                            textDecoration:
                                "none",
                            color: "#333",
                            marginRight:
                                "20px"
                        }}
                    >
                        📊 Dashboard
                    </Link>

                    <Link
                        to="/leads"
                        style={{
                            textDecoration:
                                "none",
                            color: "#333",
                            marginRight:
                                "20px"
                        }}
                    >
                        👥 Leads
                    </Link>

                    <Link
                        to="/customers"
                        style={{
                            textDecoration:
                                "none",
                            color: "#333"
                        }}
                    >
                        👤 Customers
                    </Link>

                </div>

            </header>


            {/* MAIN */}

            <main
                style={{
                    padding:
                        "30px 40px"
                }}
            >

                {/* TITLE */}

                <div
                    style={{
                        display: "flex",
                        justifyContent:
                            "space-between",
                        alignItems:
                            "center",
                        marginBottom:
                            "25px"
                    }}
                >

                    <div>

                        <h2
                            style={{
                                marginBottom:
                                    "5px"
                            }}
                        >
                            Activity Logs
                        </h2>

                        <p
                            style={{
                                color: "#777",
                                margin: 0
                            }}
                        >
                            Track calls, meetings,
                            emails and notes
                        </p>

                    </div>


                    <button
                        onClick={openForm}
                        style={{
                            backgroundColor:
                                "#2864e8",
                            color: "#fff",
                            border: "none",
                            padding:
                                "12px 20px",
                            borderRadius:
                                "7px",
                            cursor:
                                "pointer",
                            fontWeight:
                                "bold"
                        }}
                    >
                        + Add Activity
                    </button>

                </div>


                {/* SEARCH + FILTER */}

                <div
                    style={{
                        backgroundColor:
                            "#ffffff",
                        padding:
                            "20px",
                        borderRadius:
                            "10px",
                        border:
                            "1px solid #ddd",
                        marginBottom:
                            "20px",
                        display: "flex",
                        gap: "15px"
                    }}
                >

                    <input
                        type="text"
                        placeholder="Search activity or customer..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        style={{
                            flex: 1,
                            padding:
                                "12px",
                            border:
                                "1px solid #ccc",
                            borderRadius:
                                "6px",
                            fontSize:
                                "14px"
                        }}
                    />


                    <select
                        value={typeFilter}
                        onChange={(e) =>
                            setTypeFilter(
                                e.target.value
                            )
                        }
                        style={{
                            padding:
                                "12px",
                            border:
                                "1px solid #ccc",
                            borderRadius:
                                "6px",
                            minWidth:
                                "150px"
                        }}
                    >

                        <option value="All">
                            All Activities
                        </option>

                        <option value="Call">
                            Calls
                        </option>

                        <option value="Email">
                            Emails
                        </option>

                        <option value="Meeting">
                            Meetings
                        </option>

                        <option value="Note">
                            Notes
                        </option>

                    </select>

                </div>


                {/* ERROR */}

                {error && (

                    <div
                        style={{
                            backgroundColor:
                                "#ffe6e6",
                            color:
                                "#c62828",
                            padding:
                                "15px",
                            borderRadius:
                                "7px",
                            marginBottom:
                                "20px"
                        }}
                    >
                        {error}
                    </div>

                )}


                {/* ACTIVITY LIST */}

                <div
                    style={{
                        backgroundColor:
                            "#ffffff",
                        borderRadius:
                            "10px",
                        border:
                            "1px solid #ddd",
                        overflow:
                            "hidden"
                    }}
                >

                    <div
                        style={{
                            padding:
                                "20px",
                            borderBottom:
                                "1px solid #ddd"
                        }}
                    >

                        <strong>
                            {
                                filteredActivities.length
                            }
                        </strong>{" "}
                        activities found

                    </div>


                    {filteredActivities.length === 0 ? (

                        <div
                            style={{
                                padding:
                                    "50px",
                                textAlign:
                                    "center",
                                color:
                                    "#777"
                            }}
                        >
                            No activities found.
                        </div>

                    ) : (

                        <div>

                            {filteredActivities.map(
                                (activity) => (

                                    <div
                                        key={
                                            activity._id
                                        }
                                        style={{
                                            padding:
                                                "20px",
                                            borderBottom:
                                                "1px solid #eee",
                                            display:
                                                "flex",
                                            justifyContent:
                                                "space-between",
                                            gap:
                                                "20px"
                                        }}
                                    >

                                        {/* LEFT */}

                                        <div
                                            style={{
                                                display:
                                                    "flex",
                                                gap:
                                                    "15px",
                                                flex: 1
                                            }}
                                        >

                                            <div
                                                style={{
                                                    fontSize:
                                                        "25px"
                                                }}
                                            >
                                                {
                                                    getActivityIcon(
                                                        activity.type
                                                    )
                                                }
                                            </div>


                                            <div>

                                                <div
                                                    style={{
                                                        marginBottom:
                                                            "8px"
                                                    }}
                                                >

                                                    <span
                                                        style={getTypeStyle(
                                                            activity.type
                                                        )}
                                                    >
                                                        {
                                                            activity.type
                                                        }
                                                    </span>

                                                </div>


                                                <h3
                                                    style={{
                                                        margin:
                                                            "0 0 7px"
                                                    }}
                                                >
                                                    {
                                                        activity.title
                                                    }
                                                </h3>


                                                <p
                                                    style={{
                                                        margin:
                                                            "0 0 8px",
                                                        color:
                                                            "#666"
                                                    }}
                                                >
                                                    {
                                                        activity.description ||
                                                        "No description"
                                                    }
                                                </p>


                                                <p
                                                    style={{
                                                        margin: 0,
                                                        fontSize:
                                                            "13px",
                                                        color:
                                                            "#888"
                                                    }}
                                                >
                                                    👤{" "}
                                                    {
                                                        activity
                                                            .customerId
                                                            ?.name ||
                                                        "Unknown customer"
                                                    }

                                                    {" • "}

                                                    🏢{" "}
                                                    {
                                                        activity
                                                            .customerId
                                                            ?.company ||
                                                        ""
                                                    }

                                                    {" • "}

                                                    👨‍💼{" "}
                                                    {
                                                        activity.createdBy ||
                                                        "Unknown"
                                                    }

                                                </p>


                                                <p
                                                    style={{
                                                        margin:
                                                            "7px 0 0",
                                                        fontSize:
                                                            "12px",
                                                        color:
                                                            "#999"
                                                    }}
                                                >
                                                    🕒{" "}
                                                    {new Date(
                                                        activity.createdAt
                                                    ).toLocaleString()}
                                                </p>

                                            </div>

                                        </div>


                                        {/* DELETE */}

                                        <div>

                                            <button
                                                onClick={() =>
                                                    deleteActivity(
                                                        activity._id
                                                    )
                                                }
                                                style={{
                                                    padding:
                                                        "7px 12px",
                                                    border:
                                                        "none",
                                                    borderRadius:
                                                        "5px",
                                                    backgroundColor:
                                                        "#ffe6e6",
                                                    color:
                                                        "#c62828",
                                                    cursor:
                                                        "pointer"
                                                }}
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>

            </main>


            {/* ADD ACTIVITY MODAL */}

            {showForm && (

                <div
                    style={{
                        position:
                            "fixed",
                        inset: 0,
                        backgroundColor:
                            "rgba(0,0,0,0.45)",
                        display:
                            "flex",
                        alignItems:
                            "center",
                        justifyContent:
                            "center",
                        padding:
                            "20px"
                    }}
                >

                    <div
                        style={{
                            backgroundColor:
                                "#ffffff",
                            width:
                                "500px",
                            maxWidth:
                                "100%",
                            padding:
                                "30px",
                            borderRadius:
                                "12px",
                            boxSizing:
                                "border-box"
                        }}
                    >

                        <h2>
                            Add Activity
                        </h2>


                        <form
                            onSubmit={
                                handleSubmit
                            }
                        >

                            <div
                                style={
                                    fieldStyle
                                }
                            >

                                <label>
                                    Activity Type
                                </label>

                                <select
                                    name="type"
                                    value={
                                        formData.type
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    style={
                                        inputStyle
                                    }
                                >

                                    <option value="Call">
                                        Call
                                    </option>

                                    <option value="Email">
                                        Email
                                    </option>

                                    <option value="Meeting">
                                        Meeting
                                    </option>

                                    <option value="Note">
                                        Note
                                    </option>

                                </select>

                            </div>


                            <div
                                style={
                                    fieldStyle
                                }
                            >

                                <label>
                                    Title
                                </label>

                                <input
                                    name="title"
                                    value={
                                        formData.title
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                    placeholder="e.g. Follow-up call"
                                    style={
                                        inputStyle
                                    }
                                />

                            </div>


                            <div
                                style={
                                    fieldStyle
                                }
                            >

                                <label>
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={
                                        formData.description
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter activity details"
                                    rows="4"
                                    style={{
                                        ...inputStyle,
                                        resize:
                                            "vertical"
                                    }}
                                />

                            </div>


                            <div
                                style={
                                    fieldStyle
                                }
                            >

                                <label>
                                    Customer
                                </label>

                                <select
                                    name="customerId"
                                    value={
                                        formData.customerId
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                    style={
                                        inputStyle
                                    }
                                >

                                    <option value="">
                                        Select Customer
                                    </option>

                                    {customers.map(
                                        (customer) => (

                                            <option
                                                key={
                                                    customer._id
                                                }
                                                value={
                                                    customer._id
                                                }
                                            >
                                                {
                                                    customer.name
                                                }{" "}
                                                -{" "}
                                                {
                                                    customer.company
                                                }
                                            </option>

                                        )
                                    )}

                                </select>

                            </div>


                            <div
                                style={
                                    fieldStyle
                                }
                            >

                                <label>
                                    Created By
                                </label>

                                <input
                                    name="createdBy"
                                    value={
                                        formData.createdBy
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    style={
                                        inputStyle
                                    }
                                />

                            </div>


                            <div
                                style={{
                                    display:
                                        "flex",
                                    justifyContent:
                                        "flex-end",
                                    gap:
                                        "10px",
                                    marginTop:
                                        "25px"
                                }}
                            >

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowForm(
                                            false
                                        )
                                    }
                                    style={{
                                        padding:
                                            "10px 18px",
                                        border:
                                            "1px solid #ccc",
                                        backgroundColor:
                                            "#fff",
                                        borderRadius:
                                            "6px",
                                        cursor:
                                            "pointer"
                                    }}
                                >
                                    Cancel
                                </button>


                                <button
                                    type="submit"
                                    style={{
                                        padding:
                                            "10px 18px",
                                        border:
                                            "none",
                                        backgroundColor:
                                            "#2864e8",
                                        color:
                                            "#fff",
                                        borderRadius:
                                            "6px",
                                        cursor:
                                            "pointer"
                                    }}
                                >
                                    Add Activity
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}


// ==========================================
// STYLES
// ==========================================

const fieldStyle = {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "6px"
};

const inputStyle = {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
    boxSizing: "border-box"
};

export default Activities;