import User from "../models/User.js";
import { connectDB } from "../config/db.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from root directory
dotenv.config({ path: path.join(__dirname, "../../.env") });

const createTestLandlord = async () => {
  try {
    await connectDB();
    
    // Check if landlord already exists
    const existingLandlord = await User.findOne({ email: "landlord@test.com" });
    
    if (existingLandlord) {
      console.log("Test landlord already exists!");
      console.log("Email: landlord@test.com");
      console.log("Password: password123");
      process.exit(0);
    }

    // Create test landlord
    const testLandlord = await User.create({
      name: "John Property Manager",
      email: "landlord@test.com",
      password: "password123",
      age: 35,
      gender: "male",
      genderPreference: "both",
      userType: "landlord",
      companyName: "Premier Properties Ltd",
      phoneNumber: "+44 7700 900123",
      verificationStatus: "verified"
    });

    console.log("✅ Test landlord created successfully!");
    console.log("📧 Email: landlord@test.com");
    console.log("🔑 Password: password123");
    console.log("🏢 Company: Premier Properties Ltd");
    console.log("📱 Phone: +44 7700 900123");
    console.log("\nYou can now log in and create property listings!");
    
    process.exit(0);
  } catch (error) {
    console.error("Error creating test landlord:", error);
    process.exit(1);
  }
};

createTestLandlord();
