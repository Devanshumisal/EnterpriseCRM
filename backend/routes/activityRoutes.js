const express = require("express");
const Activity = require("../models/Activity");

const router = express.Router();


// ==========================================
// GET ALL ACTIVITIES
// ==========================================

router.get("/", async (req, res) => {
    try {
        const activities = await Activity.find()
            .populate("leadId")
            .populate("customerId")
            .sort({ createdAt: -1 });

        res.status(200).json(activities);

    } catch (error) {
        console.error("Error fetching activities:", error);

        res.status(500).json({
            message: "Error fetching activities"
        });
    }
});


// ==========================================
// GET SINGLE ACTIVITY
// ==========================================

router.get("/:id", async (req, res) => {
    try {
        const activity = await Activity.findById(req.params.id)
            .populate("leadId")
            .populate("customerId");

        if (!activity) {
            return res.status(404).json({
                message: "Activity not found"
            });
        }

        res.status(200).json(activity);

    } catch (error) {
        console.error("Error fetching activity:", error);

        res.status(400).json({
            message: "Invalid activity ID"
        });
    }
});


// ==========================================
// CREATE ACTIVITY
// ==========================================

router.post("/", async (req, res) => {
    try {
        const {
            type,
            title,
            description,
            leadId,
            customerId,
            createdBy
        } = req.body;


        if (!type || !title) {
            return res.status(400).json({
                message: "Activity type and title are required"
            });
        }


        const activity = new Activity({
            type,
            title,
            description,
            leadId,
            customerId,
            createdBy: createdBy || "Anusha"
        });


        const savedActivity = await activity.save();


        const populatedActivity = await Activity.findById(
            savedActivity._id
        )
            .populate("leadId")
            .populate("customerId");


        res.status(201).json(populatedActivity);

    } catch (error) {
        console.error("Error creating activity:", error);

        res.status(400).json({
            message: "Error creating activity",
            error: error.message
        });
    }
});


// ==========================================
// UPDATE ACTIVITY
// ==========================================

router.put("/:id", async (req, res) => {
    try {
        const updatedActivity =
            await Activity.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            )
            .populate("leadId")
            .populate("customerId");


        if (!updatedActivity) {
            return res.status(404).json({
                message: "Activity not found"
            });
        }


        res.status(200).json(updatedActivity);

    } catch (error) {
        console.error("Error updating activity:", error);

        res.status(400).json({
            message: "Error updating activity",
            error: error.message
        });
    }
});


// ==========================================
// DELETE ACTIVITY
// ==========================================

router.delete("/:id", async (req, res) => {
    try {
        const deletedActivity =
            await Activity.findByIdAndDelete(
                req.params.id
            );


        if (!deletedActivity) {
            return res.status(404).json({
                message: "Activity not found"
            });
        }


        res.status(200).json({
            message: "Activity deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting activity:", error);

        res.status(400).json({
            message: "Error deleting activity"
        });
    }
});


module.exports = router;