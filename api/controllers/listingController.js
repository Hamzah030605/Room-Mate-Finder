import Listing from "../models/Listing.js";
import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";

// Get all listings (for tenants to browse)
export const getAllListings = async (req, res) => {
  try {
    const {
      city,
      minPrice,
      maxPrice,
      propertyType,
      bedrooms,
      amenities,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = { isActive: true, status: "available" };

    // Apply filters
    if (city) {
      filter["address.city"] = { $regex: city, $options: "i" };
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (propertyType) {
      filter.propertyType = propertyType;
    }
    if (bedrooms) {
      filter.bedrooms = Number(bedrooms);
    }
    if (amenities) {
      const amenitiesArray = amenities.split(",");
      filter.amenities = { $in: amenitiesArray };
    }

    const listings = await Listing.find(filter)
      .populate("landlord", "name email phoneNumber companyName verificationStatus")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Listing.countDocuments(filter);

    res.json({
      success: true,
      listings,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    console.error("Error fetching listings:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get listing by ID
export const getListingById = async (req, res) => {
	try {
		const listing = await Listing.findById(req.params.id).populate('landlord', 'name profilePicture');
		
		if (!listing) {
			return res.status(404).json({
				success: false,
				message: 'Listing not found'
			});
		}

		// Increment view count
		listing.viewCount += 1;
		await listing.save();

		res.json({
			success: true,
			listing
		});
	} catch (error) {
		console.error('Error fetching listing:', error);
		res.status(500).json({
			success: false,
			message: 'Internal server error'
		});
	}
};



// Create new listing (landlords only)
export const createListing = async (req, res) => {
  try {
    const landlordId = req.user.id;
    const landlord = await User.findById(landlordId);

    if (!landlord || landlord.userType !== "landlord") {
      return res.status(403).json({ 
        success: false, 
        message: "Only landlords can create listings" 
      });
    }

    const {
      title,
      description,
      price,
      currency,
      propertyType,
      status,
      bedrooms,
      bathrooms,
      size,
      address,
      coordinates,
      amenities,
      availabilityDate,
      totalRent,
      roomsAvailable,
      totalRooms,
    } = req.body;

    // Handle image uploads
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "listings",
        });
        imageUrls.push(result.secure_url);
      }
    }

    const newListing = new Listing({
      title,
      description,
      price: Number(price),
      currency,
      propertyType,
      status,
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      size: Number(size),
      address,
      coordinates,
      amenities: amenities ? amenities.split(",") : [],
      images: imageUrls,
      availabilityDate: new Date(availabilityDate),
      landlord: landlordId,
      totalRent: Number(totalRent),
      roomsAvailable: Number(roomsAvailable),
      totalRooms: Number(totalRooms),
    });

    const savedListing = await newListing.save();

    // Add listing to landlord's listings array
    landlord.listings.push(savedListing._id);
    await landlord.save();

    res.status(201).json({
      success: true,
      message: "Listing created successfully",
      listing: savedListing,
    });
  } catch (error) {
    console.error("Error creating listing:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get landlord's listings
export const getLandlordListings = async (req, res) => {
  try {
    const landlordId = req.user.id;
    
    const listings = await Listing.find({ landlord: landlordId })
      .populate("interestedTenants.user", "name email image")
      .sort({ createdAt: -1 });

    res.json({ success: true, listings });
  } catch (error) {
    console.error("Error fetching landlord listings:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update listing (landlords only)
export const updateListing = async (req, res) => {
  try {
    const { id } = req.params;
    const landlordId = req.user.id;

    const listing = await Listing.findOne({ _id: id, landlord: landlordId });

    if (!listing) {
      return res.status(404).json({ 
        success: false, 
        message: "Listing not found or unauthorized" 
      });
    }

    // Handle new image uploads
    let newImageUrls = listing.images;
    if (req.files && req.files.length > 0) {
      const uploadedImages = [];
      for (const file of req.files) {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "listings",
        });
        uploadedImages.push(result.secure_url);
      }
      newImageUrls = [...listing.images, ...uploadedImages];
    }

    const updateData = { ...req.body };
    if (updateData.amenities) {
      updateData.amenities = updateData.amenities.split(",");
    }
    if (updateData.availabilityDate) {
      updateData.availabilityDate = new Date(updateData.availabilityDate);
    }

    updateData.images = newImageUrls;

    const updatedListing = await Listing.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Listing updated successfully",
      listing: updatedListing,
    });
  } catch (error) {
    console.error("Error updating listing:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Delete listing (landlords only)
export const deleteListing = async (req, res) => {
  try {
    const { id } = req.params;
    const landlordId = req.user.id;

    const listing = await Listing.findOne({ _id: id, landlord: landlordId });

    if (!listing) {
      return res.status(404).json({ 
        success: false, 
        message: "Listing not found or unauthorized" 
      });
    }

    await Listing.findByIdAndDelete(id);

    // Remove from landlord's listings array
    await User.findByIdAndUpdate(landlordId, {
      $pull: { listings: id },
    });

    res.json({
      success: true,
      message: "Listing deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting listing:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Express interest in a listing (tenants only)
export const expressInterest = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;
    const tenantId = req.user.id;

    const listing = await Listing.findById(id);

    if (!listing) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }

    // Check if user already expressed interest
    const existingInterest = listing.interestedTenants.find(
      (interest) => interest.user.toString() === tenantId
    );

    if (existingInterest) {
      return res.status(400).json({ 
        success: false, 
        message: "You have already expressed interest in this listing" 
      });
    }

    listing.interestedTenants.push({
      user: tenantId,
      message: message || "",
    });

    await listing.save();

    res.json({
      success: true,
      message: "Interest expressed successfully",
    });
  } catch (error) {
    console.error("Error expressing interest:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
