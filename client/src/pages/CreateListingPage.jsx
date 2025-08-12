import { useState } from 'react';
import { Header } from '../components/Header';
import { useAuthStore } from '../store/useAuthStore';
import { 
	Home, 
	MapPin, 
	DollarSign, 
	Calendar, 
	Upload, 
	Plus, 
	X, 
	Bed, 
	Bath, 
	Square,
	Save,
	ArrowLeft
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

const CreateListingPage = () => {
	const { authUser } = useAuthStore();
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const [images, setImages] = useState([]);
	const [imagePreviews, setImagePreviews] = useState([]);

	console.log('CreateListingPage - Current user:', authUser);
	console.log('CreateListingPage - User type:', authUser?.userType);

	const [formData, setFormData] = useState({
		title: '',
		description: '',
		price: '',
		currency: 'GBP',
		propertyType: 'apartment',
		status: 'available',
		bedrooms: '1',
		bathrooms: '1',
		size: '',
		address: {
			street: '',
			city: 'London',
			postcode: '',
			country: 'UK'
		},
		coordinates: {
			latitude: '',
			longitude: ''
		},
		amenities: [],
		availabilityDate: '',
		totalRent: '',
		roomsAvailable: '1',
		totalRooms: '1'
	});

	const amenitiesList = [
		{ id: 'wifi', label: 'WiFi' },
		{ id: 'gym', label: 'Gym' },
		{ id: 'parking', label: 'Parking' },
		{ id: 'garden', label: 'Garden' },
		{ id: 'balcony', label: 'Balcony' },
		{ id: 'dishwasher', label: 'Dishwasher' },
		{ id: 'washing_machine', label: 'Washing Machine' },
		{ id: 'dryer', label: 'Dryer' },
		{ id: 'air_conditioning', label: 'Air Conditioning' },
		{ id: 'heating', label: 'Heating' },
		{ id: 'pet_friendly', label: 'Pet Friendly' },
		{ id: 'furnished', label: 'Furnished' },
		{ id: 'concierge', label: 'Concierge' },
		{ id: 'security', label: 'Security' },
		{ id: 'elevator', label: 'Elevator' },
		{ id: 'wheelchair_accessible', label: 'Wheelchair Accessible' },
		{ id: 'bike_storage', label: 'Bike Storage' },
		{ id: 'roof_terrace', label: 'Roof Terrace' },
		{ id: 'swimming_pool', label: 'Swimming Pool' },
		{ id: 'coworking_space', label: 'Coworking Space' }
	];

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		if (name.includes('.')) {
			const [parent, child] = name.split('.');
			setFormData(prev => ({
				...prev,
				[parent]: {
					...prev[parent],
					[child]: value
				}
			}));
		} else {
			setFormData(prev => ({
				...prev,
				[name]: value
			}));
		}
	};

	const handleAmenityChange = (amenityId) => {
		setFormData(prev => ({
			...prev,
			amenities: prev.amenities.includes(amenityId)
				? prev.amenities.filter(id => id !== amenityId)
				: [...prev.amenities, amenityId]
		}));
	};

	const handleImageChange = (e) => {
		const files = Array.from(e.target.files);
		if (files.length + images.length > 10) {
			toast.error('Maximum 10 images allowed');
			return;
		}

		setImages(prev => [...prev, ...files]);

		// Create previews
		files.forEach(file => {
			const reader = new FileReader();
			reader.onload = (e) => {
				setImagePreviews(prev => [...prev, e.target.result]);
			};
			reader.readAsDataURL(file);
		});
	};

	const removeImage = (index) => {
		setImages(prev => prev.filter((_, i) => i !== index));
		setImagePreviews(prev => prev.filter((_, i) => i !== index));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);

		try {
			console.log('Form data before submission:', formData);
			console.log('Images before submission:', images);
			
			// Validation
			if (!formData.title.trim()) {
				toast.error('Please enter a property title');
				setLoading(false);
				return;
			}
			if (!formData.description.trim()) {
				toast.error('Please enter a description');
				setLoading(false);
				return;
			}
			if (!formData.price || formData.price <= 0) {
				toast.error('Please enter a valid price');
				setLoading(false);
				return;
			}
			if (!formData.address.street.trim()) {
				toast.error('Please enter a street address');
				setLoading(false);
				return;
			}
			if (!formData.address.postcode.trim()) {
				toast.error('Please enter a postcode');
				setLoading(false);
				return;
			}
			if (!formData.availabilityDate) {
				toast.error('Please select an availability date');
				setLoading(false);
				return;
			}

			const submitData = new FormData();
			
			// Add all form data
			Object.keys(formData).forEach(key => {
				if (key === 'address' || key === 'coordinates') {
					Object.keys(formData[key]).forEach(subKey => {
						submitData.append(`${key}.${subKey}`, formData[key][subKey]);
					});
				} else if (key === 'amenities') {
					submitData.append(key, formData[key].join(','));
				} else {
					submitData.append(key, formData[key]);
				}
			});

			// Add images
			images.forEach(image => {
				submitData.append('images', image);
			});

			console.log('Submitting listing data...');
			const response = await axios.post('/api/listings', submitData, {
				headers: {
					'Content-Type': 'multipart/form-data'
				}
			});

			console.log('Response:', response.data);

			if (response.data.success) {
				toast.success('Listing created successfully!');
				navigate('/landlord/my-listings');
			}
		} catch (error) {
			console.error('Error creating listing:', error);
			console.error('Error response:', error.response?.data);
			const errorMessage = error.response?.data?.message || error.message || 'Failed to create listing';
			toast.error(errorMessage);
		} finally {
			setLoading(false);
		}
	};

	// Redirect if not a landlord
	if (!authUser || authUser.userType !== 'landlord') {
		return (
			<div className='min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center'>
				<div className='text-center'>
					<h1 className='text-2xl font-bold text-gray-800 mb-4'>Access Denied</h1>
					<p className='text-gray-600 mb-6'>Only landlords can create listings.</p>
					<Link to='/' className='bg-amber-500 text-white px-6 py-2 rounded-lg'>
						Go Home
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-amber-50 to-orange-50'>
			<Header />
			
			<div className='container mx-auto px-4 py-8'>
				{/* Header */}
				<div className='flex items-center mb-8'>
					<Link 
						to='/landlord/my-listings'
						className='flex items-center text-amber-600 hover:text-amber-700 mr-4'
					>
						<ArrowLeft className='w-5 h-5 mr-1' />
						Back to Listings
					</Link>
					<h1 className='text-3xl font-bold text-gray-800'>Create New Listing</h1>
				</div>

				<form onSubmit={handleSubmit} className='max-w-4xl mx-auto'>
					<div className='bg-white rounded-2xl shadow-lg p-8 space-y-8'>
						{/* Basic Information */}
						<div>
							<h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center'>
								<Home className='w-5 h-5 mr-2 text-amber-600' />
								Basic Information
							</h2>
							<div className='grid md:grid-cols-2 gap-6'>
								<div className='md:col-span-2'>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Title
									</label>
									<input
										type='text'
										name='title'
										value={formData.title}
										onChange={handleInputChange}
										placeholder='e.g., Modern 2BR Apartment in Canary Wharf'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
								<div className='md:col-span-2'>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Description
									</label>
									<textarea
										name='description'
										value={formData.description}
										onChange={handleInputChange}
										placeholder='Describe your property in detail...'
										rows={4}
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Property Type
									</label>
									<select
										name='propertyType'
										value={formData.propertyType}
										onChange={handleInputChange}
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white'
									>
										<option value='apartment'>Apartment</option>
										<option value='house'>House</option>
										<option value='studio'>Studio</option>
										<option value='room'>Single Room</option>
										<option value='shared'>Shared Room</option>
									</select>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Status
									</label>
									<select
										name='status'
										value={formData.status}
										onChange={handleInputChange}
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white'
									>
										<option value='available'>Available</option>
										<option value='pending'>Pending</option>
										<option value='rented'>Rented</option>
									</select>
								</div>
							</div>
						</div>

						{/* Pricing */}
						<div>
							<h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center'>
								<DollarSign className='w-5 h-5 mr-2 text-amber-600' />
								Pricing
							</h2>
							<div className='grid md:grid-cols-3 gap-6'>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Price per Room/Month
									</label>
									<input
										type='number'
										name='price'
										value={formData.price}
										onChange={handleInputChange}
										placeholder='950'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Currency
									</label>
									<select
										name='currency'
										value={formData.currency}
										onChange={handleInputChange}
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white'
									>
										<option value='GBP'>GBP (£)</option>
										<option value='USD'>USD ($)</option>
										<option value='EUR'>EUR (€)</option>
									</select>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Total Monthly Rent
									</label>
									<input
										type='number'
										name='totalRent'
										value={formData.totalRent}
										onChange={handleInputChange}
										placeholder='1900'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
									/>
								</div>
							</div>
						</div>

						{/* Property Details */}
						<div>
							<h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center'>
								<Square className='w-5 h-5 mr-2 text-amber-600' />
								Property Details
							</h2>
							<div className='grid md:grid-cols-3 gap-6 mb-6'>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Total Bedrooms
									</label>
									<input
										type='number'
										name='bedrooms'
										value={formData.bedrooms}
										onChange={handleInputChange}
										min='0'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Bathrooms
									</label>
									<input
										type='number'
										name='bathrooms'
										value={formData.bathrooms}
										onChange={handleInputChange}
										min='0'
										step='0.5'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Size (sq ft)
									</label>
									<input
										type='number'
										name='size'
										value={formData.size}
										onChange={handleInputChange}
										placeholder='1200'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
							</div>
							<div className='grid md:grid-cols-2 gap-6'>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Total Rooms
									</label>
									<input
										type='number'
										name='totalRooms'
										value={formData.totalRooms}
										onChange={handleInputChange}
										min='1'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Rooms Available
									</label>
									<input
										type='number'
										name='roomsAvailable'
										value={formData.roomsAvailable}
										onChange={handleInputChange}
										min='1'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
							</div>
						</div>

						{/* Address */}
						<div>
							<h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center'>
								<MapPin className='w-5 h-5 mr-2 text-amber-600' />
								Address
							</h2>
							<div className='grid md:grid-cols-2 gap-6'>
								<div className='md:col-span-2'>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Street Address
									</label>
									<input
										type='text'
										name='address.street'
										value={formData.address.street}
										onChange={handleInputChange}
										placeholder='123 Main Street'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										City
									</label>
									<input
										type='text'
										name='address.city'
										value={formData.address.city}
										onChange={handleInputChange}
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
								<div>
									<label className='block text-sm font-semibold text-gray-700 mb-2'>
										Postcode
									</label>
									<input
										type='text'
										name='address.postcode'
										value={formData.address.postcode}
										onChange={handleInputChange}
										placeholder='SW1A 1AA'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
										required
									/>
								</div>
							</div>
						</div>

						{/* Amenities */}
						<div>
							<h2 className='text-xl font-semibold text-gray-800 mb-6'>
								Amenities
							</h2>
							<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
								{amenitiesList.map(amenity => (
									<label
										key={amenity.id}
										className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
											formData.amenities.includes(amenity.id)
												? 'border-amber-500 bg-amber-50 text-amber-700'
												: 'border-gray-300 hover:border-amber-300'
										}`}
									>
										<input
											type='checkbox'
											checked={formData.amenities.includes(amenity.id)}
											onChange={() => handleAmenityChange(amenity.id)}
											className='sr-only'
										/>
										<span className='text-sm font-medium'>{amenity.label}</span>
									</label>
								))}
							</div>
						</div>

						{/* Availability Date */}
						<div>
							<h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center'>
								<Calendar className='w-5 h-5 mr-2 text-amber-600' />
								Availability
							</h2>
							<div className='max-w-md'>
								<label className='block text-sm font-semibold text-gray-700 mb-2'>
									Available From
								</label>
								<input
									type='date'
									name='availabilityDate'
									value={formData.availabilityDate}
									onChange={handleInputChange}
									className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500'
									required
								/>
							</div>
						</div>

						{/* Images */}
						<div>
							<h2 className='text-xl font-semibold text-gray-800 mb-6 flex items-center'>
								<Upload className='w-5 h-5 mr-2 text-amber-600' />
								Images
							</h2>
							<div className='space-y-4'>
								<div className='flex items-center justify-center w-full'>
									<label className='flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100'>
										<div className='flex flex-col items-center justify-center pt-5 pb-6'>
											<Upload className='w-8 h-8 mb-2 text-gray-500' />
											<p className='text-sm text-gray-500'>
												<span className='font-semibold'>Click to upload</span> or drag and drop
											</p>
											<p className='text-xs text-gray-500'>PNG, JPG up to 5MB (Max 10 images)</p>
										</div>
										<input
											type='file'
											multiple
											accept='image/*'
											onChange={handleImageChange}
											className='hidden'
										/>
									</label>
								</div>

								{imagePreviews.length > 0 && (
									<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
										{imagePreviews.map((preview, index) => (
											<div key={index} className='relative'>
												<img
													src={preview}
													alt={`Preview ${index + 1}`}
													className='w-full h-32 object-cover rounded-lg'
												/>
												<button
													type='button'
													onClick={() => removeImage(index)}
													className='absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600'
												>
													<X className='w-4 h-4' />
												</button>
											</div>
										))}
									</div>
								)}
							</div>
						</div>

						{/* Submit */}
						<div className='flex justify-end pt-6 border-t border-gray-200'>
							<button
								type='submit'
								disabled={loading}
								className='bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors flex items-center disabled:opacity-50'
							>
								{loading ? (
									<>
										<div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
										Creating...
									</>
								) : (
									<>
										<Save className='w-5 h-5 mr-2' />
										Create Listing
									</>
								)}
							</button>
						</div>
					</div>
				</form>
			</div>
		</div>
	);
};

export default CreateListingPage;
