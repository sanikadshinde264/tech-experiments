const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const Admin = require("./models/Admin");

const createAdmin = async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, MONGO_URI } = process.env;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
    }

    await mongoose.connect(MONGO_URI);

    const exists = await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() });
    if (exists) {
      console.log("Admin already exists:", exists.email);
    } else {
      await Admin.create({
        name: ADMIN_NAME || "Admin",
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
      });
      console.log("Admin created:", ADMIN_EMAIL);
    }

    process.exit(0);
  } catch (error) {
    console.error("Failed to create admin:", error.message);
    process.exit(1);
  }
};

createAdmin();