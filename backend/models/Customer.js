const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        company: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true
        },

        phone: {
            type: String
        },

        address: {
            type: String
        },

        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active"
        },

        totalValue: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Customer",
    customerSchema
);