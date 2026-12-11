
const express = require("express");

const router = express.Router();

// Import the authentication functions
const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

// Import the announcement controller
const {
    createAnnouncement,
    getAnnouncements,
    getAllAnnouncements,
    updateAnnouncement,
    deleteAnnouncement
} = require("../controllers/announcementController");

// Admin can create announcements
router.post(
    "/",
    protect,
    authorizeRoles("ADMIN"),
    createAnnouncement
);

// Employees can view active announcements
router.get(
    "/",
    protect,
    authorizeRoles("EMPLOYEE"),
    getAnnouncements
);
router.get("/admin/all", protect, authorizeRoles("ADMIN"), getAllAnnouncements);
// Admin can update announcements
router.put(
    "/:id",
    protect,
    authorizeRoles("ADMIN"),
    updateAnnouncement
);

// Admin can delete announcements
router.delete(
    "/:id",
    protect,
    authorizeRoles("ADMIN"),
    deleteAnnouncement
);

module.exports = router;
