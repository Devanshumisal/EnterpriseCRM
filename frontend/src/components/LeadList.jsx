function LeadList({ leads, onDelete, onEdit }) {

    if (leads.length === 0) {
        return (
            <div>
                <h2>Lead List</h2>
                <p>No leads found.</p>
            </div>
        );
    }

    return (
        <div>
            <h2>Lead List</h2>

            {leads.map((lead) => (
                <div
                    key={lead._id}
                    style={{
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        padding: "15px",
                        marginBottom: "15px"
                    }}
                >
                    <h3>{lead.name}</h3>

                    <p>
                        <strong>Company:</strong>{" "}
                        {lead.company}
                    </p>

                    <p>
                        <strong>Email:</strong>{" "}
                        {lead.email}
                    </p>

                    <p>
                        <strong>Phone:</strong>{" "}
                        {lead.phone || "Not provided"}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        {lead.status}
                    </p>

                    <p>
                        <strong>Deal Value:</strong>{" "}
                        ₹{lead.dealValue || 0}
                    </p>

                    <div style={{ marginTop: "10px" }}>

                        <button
                            onClick={() => onEdit(lead)}
                            style={{
                                padding: "8px 15px",
                                marginRight: "10px",
                                cursor: "pointer"
                            }}
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => onDelete(lead._id)}
                            style={{
                                padding: "8px 15px",
                                cursor: "pointer"
                            }}
                        >
                            Delete
                        </button>

                    </div>
                </div>
            ))}
        </div>
    );
}

export default LeadList;