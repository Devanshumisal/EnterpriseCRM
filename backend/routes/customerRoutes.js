const express = require("express");
const Customer = require("../models/Customer");

const router = express.Router();

// GET all customers
router.get("/", async (req, res) => {
    try {
        const customers = await Customer.find().sort({
            createdAt: -1
        });

        res.status(200).json(customers);
    } catch (error) {
        console.error("Error fetching customers:", error);

        res.status(500).json({
            message: "Error fetching customers"
        });
    }
});

// GET single customer
router.get("/:id", async (req, res) => {
    try {
        const customer = await Customer.findById(
            req.params.id
        );

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json(customer);
    } catch (error) {
        res.status(400).json({
            message: "Invalid customer ID"
        });
    }
});

// CREATE customer
router.post("/", async (req, res) => {
    try {
        const {
            name,
            company,
            email,
            phone,
            address,
            status,
            totalValue
        } = req.body;

        if (!name || !company || !email) {
            return res.status(400).json({
                message: "Name, company and email are required"
            });
        }

        const existingCustomer = await Customer.findOne({
            email
        });

        if (existingCustomer) {
            return res.status(400).json({
                message: "Customer with this email already exists"
            });
        }

        const customer = new Customer({
            name,
            company,
            email,
            phone,
            address,
            status,
            totalValue
        });

        const savedCustomer = await customer.save();

        res.status(201).json(savedCustomer);
    } catch (error) {
        console.error("Error creating customer:", error);

        res.status(400).json({
            message: "Error creating customer",
            error: error.message
        });
    }
});

// UPDATE customer
router.put("/:id", async (req, res) => {
    try {
        const updatedCustomer =
            await Customer.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!updatedCustomer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json(updatedCustomer);
    } catch (error) {
        console.error("Error updating customer:", error);

        res.status(400).json({
            message: "Error updating customer",
            error: error.message
        });
    }
});

// DELETE customer
router.delete("/:id", async (req, res) => {
    try {
        const deletedCustomer =
            await Customer.findByIdAndDelete(
                req.params.id
            );

        if (!deletedCustomer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting customer:", error);

        res.status(400).json({
            message: "Error deleting customer"
        });
    }
});

module.exports = router;
