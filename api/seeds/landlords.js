import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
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
  },
  {
    name: "Noah Garcia",
    email: "noah.garcia@homes.com",
    password: "password123",
    userType: "landlord",
    companyName: "Garcia Homes",
    phoneNumber: "+44 7678 901 234",
    age: 40,
    gender: "male",
    genderPreference: "both"
  },
  {
    name: "Mia Rodriguez", 
    email: "mia.rodriguez@lettings.com",
    password: "password123",
    userType: "landlord",
    companyName: "Rodriguez Lettings",
    phoneNumber: "+44 7789 012 345",
    age: 29,
    gender: "female",
    genderPreference: "both"
  },
  {
    name: "Liam Anderson",
    email: "liam.anderson@realty.com",
    password: "password123",
    userType: "landlord",
    companyName: "Anderson Realty Group",
    phoneNumber: "+44 7890 123 456",
    age: 37,
    gender: "male",
    genderPreference: "both"
  },
  {
    name: "Charlotte Taylor",
    email: "charlotte.taylor@properties.com",
    password: "password123", 
    userType: "landlord",
    companyName: "Taylor Properties",
    phoneNumber: "+44 7901 234 567",
    age: 31,
    gender: "female",
    genderPreference: "both"
  },
  {
    name: "Lucas Johnson",
    email: "lucas.johnson@housing.com",
    password: "password123",
    userType: "landlord",
    companyName: "Johnson Housing Ltd",
    phoneNumber: "+44 7012 345 678",
    age: 44,
    gender: "male",
    genderPreference: "both"
  },
  {
    name: "Amelia White",
    email: "amelia.white@estates.com",
    password: "password123",
    userType: "landlord",
    companyName: "White Estates",
    phoneNumber: "+44 7123 456 789",
    age: 36,
    gender: "female",
    genderPreference: "both"
  },
  {
    name: "Benjamin Lee",
    email: "benjamin.lee@rentals.com", 
    password: "password123",
    userType: "landlord",
    companyName: "Lee Property Rentals",
    phoneNumber: "+44 7234 567 890",
    age: 41,
    gender: "male",
    genderPreference: "both"
  },
  {
    name: "Harper Clark",
    email: "harper.clark@management.com",
    password: "password123",
    userType: "landlord",
    companyName: "Clark Property Management",
    phoneNumber: "+44 7345 678 901",
    age: 34,
    gender: "female",
    genderPreference: "both"
  },
  {
    name: "Ethan Lewis",
    email: "ethan.lewis@lettings.com",
    password: "password123",
    userType: "landlord",
    companyName: "Lewis Lettings Agency",
    phoneNumber: "+44 7456 789 012",
    age: 39,
    gender: "male",
    genderPreference: "both"
  },
  {
    name: "Ava Walker",
    email: "ava.walker@properties.com",
    password: "password123",
    userType: "landlord",
    companyName: "Walker Properties Group", 
    phoneNumber: "+44 7567 890 123",
    age: 32,
    gender: "female",
    genderPreference: "both"
  }
];

async function seedLandlords() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Check if landlords already exist
    for (const landlordData of landlords) {
      const existingUser = await User.findOne({ email: landlordData.email });
      
      if (existingUser) {
        console.log(`Landlord ${landlordData.email} already exists, skipping...`);
        continue;
      }

      // Create new landlord (password will be hashed by User model pre-save hook)
      const newLandlord = new User({
        ...landlordData
      });

      await newLandlord.save();
      console.log(`✅ Created landlord: ${landlordData.name} (${landlordData.email})`);
    }

    console.log('\n🎉 Successfully seeded 15 landlord users!');
    console.log('\n📋 Landlord Login Credentials:');
    landlords.forEach((landlord, index) => {
      console.log(`${index + 1}. ${landlord.name}`);
      console.log(`   Email: ${landlord.email}`);
      console.log(`   Password: ${landlord.password}`);
      console.log(`   Company: ${landlord.companyName}`);
      console.log('');
    });

  } catch (error) {
    console.error('Error seeding landlords:', error);
  } finally {
    mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the seed function
seedLandlords();
