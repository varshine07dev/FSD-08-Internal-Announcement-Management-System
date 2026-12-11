
const Announcement = require("../models/Announcement");

// CREATE ANNOUNCEMENT
const createAnnouncement = async (req, res) => {
    try {

        // Get announcement details from the request
        const { title, description, expiryDate } = req.body;

        // Check whether all fields are provided
        if (!title || !description || !expiryDate) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        // Check whether the expiry date is valid and in the future
        const selectedDate = new Date(expiryDate);

        if (isNaN(selectedDate.getTime()) || selectedDate <= new Date()) {
            return res.status(400).json({
                message: "Please select a valid future expiry date"
            });
        }

        // Create a new announcement in MongoDB
        const announcement = await Announcement.create({
            title: title,
            description: description,
            expiryDate: selectedDate,
            createdBy: req.user._id
        });

        // Send success response
        res.status(201).json({
            message: "Announcement created successfully",
            announcement: announcement
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// VIEW ACTIVE ANNOUNCEMENTS
const getAnnouncements = async (req, res) => {
    try {

        // Get announcements that are published
        // and have not expired
        const announcements = await Announcement.find({
            isPublished: true,
            expiryDate: { $gt: new Date() }
        })
        .sort({ createdAt: -1 });

        // Send the announcements
        res.status(200).json({
            message: "Announcements fetched successfully",
            announcements: announcements
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE ANNOUNCEMENT
const updateAnnouncement = async (req, res) => {
    try {

        // Get the announcement ID from the URL
        const id = req.params.id;

        // Find the announcement in MongoDB
        const announcement = await Announcement.findById(id);

        // Check whether the announcement exists
        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        // Get the updated details
        const { title, description, expiryDate, isPublished } = req.body;

        if (expiryDate) {
            const selectedDate = new Date(expiryDate);

            if (isNaN(selectedDate.getTime()) || selectedDate <= new Date()) {
                return res.status(400).json({
                    message: "Please select a valid future expiry date"
                });
            }

            announcement.expiryDate = selectedDate;
        }

        // Update the announcement details
        if (title) {
            announcement.title = title;
        }

        if (description) {
            announcement.description = description;
        }

        if (typeof isPublished === "boolean") {
            announcement.isPublished = isPublished;
        }

        // Save the updated announcement
        await announcement.save();

        res.status(200).json({
            message: "Announcement updated successfully",
            announcement: announcement
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


 // DELETE ANNOUNCEMENT
const deleteAnnouncement = async (req, res) => {
    try {

        // Get announcement ID from the URL
        const id = req.params.id;

        // Find the announcement
        const announcement = await Announcement.findById(id);

        // Check whether it exists
        if (!announcement) {
            return res.status(404).json({
                message: "Announcement not found"
            });
        }

        // Delete the announcement
        await Announcement.findByIdAndDelete(id);

        // Send success message
        res.status(200).json({
            message: "Announcement deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};




const getAllAnnouncements = async (req, res) => {
    try {
        const announcements = await Announcement.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "All announcements fetched successfully",
            announcements
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching announcements",
            error: error.message
        });
    }
};

// Export the function
module.exports = {
    createAnnouncement,
    getAnnouncements,
    getAllAnnouncements,
    updateAnnouncement,
    deleteAnnouncement
};




