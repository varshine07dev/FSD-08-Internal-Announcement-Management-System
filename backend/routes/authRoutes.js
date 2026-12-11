
const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getEmployees
} = require("../controllers/authController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

// Register user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Get user profile
router.get("/profile", protect, (req, res) => {
    res.json({
        message: "Profile accessed successfully",
        user: {
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }
    });
});

// Admin-only test route
router.get("/admin-test", protect, authorizeRoles("ADMIN"), (req, res) => {
    res.json({
        message: "Welcome Admin! You have access."
    });
});


module.exports = router;

router.get(
    "/employees",
    protect,
    authorizeRoles("ADMIN"),
    getEmployees
);

