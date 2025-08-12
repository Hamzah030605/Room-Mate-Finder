import mongoose from 'mongoose';
import User from '../models/User.js';
import { config } from 'dotenv';

config();

const landlords = [
  {
    name: "Emma Thompson",
    email: "emma.thompson@properties.com",
    password: "password123",
    userType: "landlord",
    companyName: "Thompson Properties Ltd",
    phoneNumber: "+44 7123 456 789",
    age: 35,
    gender: "female",
    genderPreference: "both"
  },
  {
    name: "James Wilson",
    email: "james.wilson@estates.com",
    password: "password123", 
    userType: "landlord",
    companyName: "Wilson Estates",
    phoneNumber: "+44 7234 567 890",
    age: 42,
    gender: "male",
    genderPreference: "both"
  },
  {
    name: "Sophie Martinez",
    email: "sophie.martinez@housing.com",
    password: "password123",
    userType: "landlord", 
    companyName: "Martinez Housing Solutions",
    phoneNumber: "+44 7345 678 901",
    age: 38,
    gender: "female",
    genderPreference: "both"
  },
  {
    name: "Oliver Brown",
    email: "oliver.brown@rentals.com",
    password: "password123",
    userType: "landlord",
    companyName: "Brown Rentals",
    phoneNumber: "+44 7456 789 012",
    age: 45,
    gender: "male",
    genderPreference: "both"
  },
  {
    name: "Isabella Davis",
    email: "isabella.davis@properties.com", 
    password: "password123",
    userType: "landlord",
    companyName: "Davis Property Management",
    phoneNumber: "+44 7567 890 123",
    age: 33,
    gender: "female",
    genderPreference: "both"
  }
];

async function resetAllLandlords() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    for (const landlordData of landlords) {
      // Delete existing account
      await User.deleteOne({ email: landlordData.email });
      console.log(`Deleted existing ${landlordData.name} account`);

      // Create new landlord account (password will be hashed by User model)
      const newLandlord = new User(landlordData);
      await newLandlord.save();
      console.log(`✅ Created ${landlordData.name} account with proper password hashing`);
    }

    console.log('\n🎉 All landlord accounts reset successfully!');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

resetAllLandlords();
