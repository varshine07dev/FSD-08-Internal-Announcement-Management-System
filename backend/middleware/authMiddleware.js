
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Check whether the user is logged in
const protect = async (req, res, next) => {
    try {

        // Get the token from the request
        const token = req.headers.authorization;

        // Check whether the token exists
        if (!token) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // Remove the word "Bearer " from the token
        const actualToken = token.split(" ")[1];

        // Verify the token
        const decodedToken = jwt.verify(
            actualToken,
            process.env.JWT_SECRET
        );

        // Find the user in MongoDB
        const user = await User.findById(decodedToken.id);

        // Check whether the user exists
        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        // Check whether the user account is active
        if (!user.isActive) {
            return res.status(401).json({
                message: "Your account is inactive"
            });
        }

        // Store user details for the next function
        req.user = user;

        // Allow the request to continue
        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid or expired token. Please login again"
        });
    }
};


// Check whether the user has the required role
const authorizeRoles = (role) => {
    return (req, res, next) => {

        // Compare the user's role with the required role
        if (req.user.role !== role) {
            return res.status(403).json({
                message: "You do not have permission"
            });
        }

        // Allow the request to continue
        next();
    };
};


// Export the functions
module.exports = {
    protect,
    authorizeRoles
};
