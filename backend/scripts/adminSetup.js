const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const User = require("../models/Employee");

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => {
    console.error("❌ DB connection failed:", err);
    process.exit(1);
});

async function createAdmin() {
    try {
        const email = "md@digitalflyhigh.in";
        const password = "Admin@123"; // Change later for security
        const existingAdmin = await User.findOne({ email });
        if (existingAdmin) {
            console.log("⚠️ Admin already exists");
            process.exit();
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = new User({
            name: "Admin",
            email,
            password: hashedPassword,
            role: "admin",
            department: null
        });

        await admin.save();
        console.log("Admin created successfully!");
        process.exit();
    } catch (err) {
        console.error(" Error creating admin:", err);
        process.exit(1);
    }
}

createAdmin();
