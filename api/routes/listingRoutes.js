import express from 'express';
import { protectRoute } from '../middleware/auth.js';
import {
	getAllListings,
	getListingById,
	createListing,
	getLandlordListings,
	updateListing,
	deleteListing,
	expressInterest,
} from '../controllers/listingController.js';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, 'uploads/');
	},
	filename: function (req, file, cb) {
		cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
	}
});

const upload = multer({
	storage: storage,
	limits: {
		fileSize: 5 * 1024 * 1024, // 5MB limit
	},
	fileFilter: (req, file, cb) => {
		if (file.mimetype.startsWith('image/')) {
			cb(null, true);
		} else {
			cb(new Error('Only image files are allowed!'), false);
		}
	}
});

// Public routes
router.get('/', getAllListings);
router.get('/:id', getListingById);

// Protected routes (require authentication)
router.use(protectRoute);

// Landlord routes
router.get('/landlord/my-listings', getLandlordListings);
router.post('/', upload.array('images', 10), createListing);
router.put('/:id', upload.array('images', 10), updateListing);
router.delete('/:id', deleteListing);

// Tenant routes
router.post('/:id/interest', expressInterest);

export default router;
