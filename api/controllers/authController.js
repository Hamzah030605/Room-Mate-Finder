import User from "../models/User.js";
import jwt from "jsonwebtoken";

const signToken = (id) => {
	// jwt token
	return jwt.sign({ id }, process.env.JWT_SECRET, {
		expiresIn: "7d",
	});
};

export const signup = async (req, res) => {
	const { name, email, password, age, gender, genderPreference, userType, companyName, phoneNumber } = req.body;
	try {
		// Basic validation
		if (!name || !email || !password || !age) {
			return res.status(400).json({
				success: false,
				message: "Name, email, password, and age are required",
			});
		}

		// Tenant-specific validation
		if (userType === "tenant" || !userType) {
			if (!gender || !genderPreference) {
				return res.status(400).json({
					success: false,
					message: "Gender and gender preference are required for tenants",
				});
			}
		}

		// Landlord-specific validation
		if (userType === "landlord") {
			if (!phoneNumber) {
				return res.status(400).json({
					success: false,
					message: "Phone number is required for landlords",
				});
			}
		}

		if (age < 18) {
			return res.status(400).json({
				success: false,
				message: "You must be at least 18 years old",
			});
		}

		if (password.length < 6) {
			return res.status(400).json({
				success: false,
				message: "Password must be at least 6 characters",
			});
		}

		const userData = {
			name,
			email,
			password,
			age,
			userType: userType || "tenant",
		};

		// Add tenant-specific fields
		if (userType === "tenant" || !userType) {
			userData.gender = gender;
			userData.genderPreference = genderPreference;
		}

		// Add landlord specific fields if userType is landlord
		if (userType === "landlord") {
			if (companyName) userData.companyName = companyName;
			userData.phoneNumber = phoneNumber;
			// Set default values for required fields for landlords
			userData.gender = "male";
			userData.genderPreference = "both";
		}

		const newUser = await User.create(userData);

		const token = signToken(newUser._id);

		res.cookie("jwt", token, {
			maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
			httpOnly: true, // prevents XSS attacks
			sameSite: "strict", // prevents CSRF attacks
			secure: process.env.NODE_ENV === "production",
		});

		res.status(201).json({
			success: true,
			user: newUser,
		});
	} catch (error) {
		console.log("Error in signup controller:", error);
		res.status(500).json({ success: false, message: "Server error" });
	}
};
export const login = async (req, res) => {
	const { email, password } = req.body;
	try {
		if (!email || !password) {
			return res.status(400).json({
				success: false,
				message: "All fields are required",
			});
		}

		const user = await User.findOne({ email }).select("+password");

		if (!user || !(await user.matchPassword(password))) {
			return res.status(401).json({
				success: false,
				message: "Invalid email or password",
			});
		}

		const token = signToken(user._id);

		res.cookie("jwt", token, {
			maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
			httpOnly: true, // prevents XSS attacks
			sameSite: "strict", // prevents CSRF attacks
			secure: process.env.NODE_ENV === "production",
		});

		res.status(200).json({
			success: true,
			user,
		});
	} catch (error) {
		console.log("Error in login controller:", error);
		res.status(500).json({ success: false, message: "Server error" });
	}
};
export const logout = async (req, res) => {
	res.clearCookie("jwt");
	res.status(200).json({ success: true, message: "Logged out successfully" });
};
