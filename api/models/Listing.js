import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      required: true,
      enum: ["GBP", "USD", "EUR"],
      default: "GBP",
    },
    propertyType: {
      type: String,
      required: true,
      enum: ["apartment", "house", "studio", "room", "shared"],
    },
    status: {
      type: String,
      required: true,
      enum: ["available", "pending", "rented"],
      default: "available",
    },
    bedrooms: {
      type: Number,
      required: true,
      min: 0,
    },
    bathrooms: {
      type: Number,
      required: true,
      min: 0,
    },
    size: {
      type: Number, // in square feet
      required: true,
    },
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      postcode: { type: String, required: true },
      country: { type: String, required: true, default: "UK" },
    },
    coordinates: {
      latitude: { type: Number },
      longitude: { type: Number },
    },
    amenities: [
      {
        type: String,
        enum: [
          "wifi",
          "gym",
          "parking",
          "garden",
          "balcony",
          "dishwasher",
          "washing_machine",
          "dryer",
          "air_conditioning",
          "heating",
          "pet_friendly",
          "smoking_allowed",
          "furnished",
          "unfurnished",
          "concierge",
          "security",
          "elevator",
          "wheelchair_accessible",
          "bike_storage",
          "roof_terrace",
          "swimming_pool",
          "sauna",
          "cinema_room",
          "coworking_space",
        ],
      },
    ],
    images: [
      {
        type: String, // Cloudinary URLs
      },
    ],
    availabilityDate: {
      type: Date,
      required: true,
    },
    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    totalRent: {
      type: Number, // Total rent for the property
    },
    roomsAvailable: {
      type: Number,
      required: true,
      min: 1,
    },
    totalRooms: {
      type: Number,
      required: true,
      min: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    interestedTenants: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        dateInterested: {
          type: Date,
          default: Date.now,
        },
        message: String,
      },
    ],
  },
  { timestamps: true }
);

// Index for better search performance
listingSchema.index({ "address.city": 1, price: 1, status: 1 });
listingSchema.index({ landlord: 1 });
listingSchema.index({ availabilityDate: 1 });

const Listing = mongoose.model("Listing", listingSchema);

export default Listing;
