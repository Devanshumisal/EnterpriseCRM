const express = require("express");
const Lead = require("../models/Lead");
const Customer = require("../models/Customer");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const leads = await Lead.find();
        const customers = await Customer.find();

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

        const totalDealValue = leads.reduce(
            (total, lead) => {
                return total + (Number(lead.dealValue) || 0);
            },
            0
        );

        const totalCustomers = customers.length;

        const activeCustomers = customers.filter(
            customer => customer.status === "Active"
        ).length;

        const inactiveCustomers = customers.filter(
            customer => customer.status === "Inactive"
        ).length;

        res.status(200).json({
            leads: {
                total: totalLeads,
                new: newLeads,
                contacted: contactedLeads,
                qualified: qualifiedLeads,
                won: wonLeads,
                lost: lostLeads
            },

            customers: {
                total: totalCustomers,
                active: activeCustomers,
                inactive: inactiveCustomers
            },

            totalDealValue
        });

    } catch (error) {
        console.error(
            "Dashboard statistics error:",
            error
        );

        res.status(500).json({
            message: "Error fetching dashboard statistics",
            error: error.message
        });
    }
});

module.exports = router;