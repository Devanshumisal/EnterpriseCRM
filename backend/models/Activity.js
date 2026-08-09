const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: [
                "Call",
                "Email",
                "Meeting",
                "Note",
                "Task",
                "Follow-up"
            ],
            required: true
        },

        title: {
            type: String,
            required: true
        },

        description: {
            type: String
        },

        leadId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lead"
        },

        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer"
        },

        createdBy: {
            type: String,
            default: "Anusha"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Activity",
    activitySchema
);