
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const User = require("./models/User");

dotenv.config();

const makeAdmin = async () => {
    try {
        console.log("Connecting to MongoDB...");

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected!");

        const user = await User.findOne({
            email: "hemavarshine07@gmail.com"
        });

        if (!user) {
            console.log("User not found!");
        } else {
            user.role = "ADMIN";
            await user.save();

            console.log("User successfully promoted to ADMIN!");
        }

        await mongoose.disconnect();

    } catch (error) {
        console.log("Error:", error.message);
    }
};

makeAdmin();
