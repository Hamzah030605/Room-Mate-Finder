import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { MapPin, Calendar, DollarSign, Users, Star, Wifi, Car, Coffee, Bed, Bath, Square, Heart, Eye, Filter, Search, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from '../lib/axios';

const HomePage = () => {
	const [searchFilters, setSearchFilters] = useState({
		location: '',
		priceRange: 'all',
		roomType: 'all',
		moveInDate: ''
	});

	const [apartments, setApartments] = useState([]);
	const [filteredApartments, setFilteredApartments] = useState([]);
	const [loading, setLoading] = useState(true);
	const [showFilters, setShowFilters] = useState(false);

	// Fetch listings from API
	useEffect(() => {
		const fetchListings = async () => {
			try {
				setLoading(true);
				const response = await axios.get('/api/listings');
				
				if (response.data.success) {
					const transformedListings = response.data.listings.map(listing => ({
						id: listing._id,
						title: listing.title,
						description: listing.description,
						price: listing.price,
						location: `${listing.address.city}, ${listing.address.postcode}`,
						images: listing.images.length > 0 ? listing.images : ['/public/female/1.jpg'],
						totalRooms: listing.totalRooms,
						roomsAvailable: listing.roomsAvailable,
						bathrooms: listing.bathrooms,
						sqft: listing.size,
						moveInDate: listing.availabilityDate,
						amenities: listing.amenities,
						landlord: listing.landlord?.name || 'Property Manager',
						totalRent: listing.totalRent,
						rating: '4.8',
						verified: listing.landlord?.verificationStatus === 'verified'
					}));
					setApartments(transformedListings);
				}
			} catch (error) {
				console.error('Error fetching listings:', error);
			} finally {
				setLoading(false);
			}
		};

		fetchListings();
	}, []);

	useEffect(() => {
		let filtered = apartments;

		if (searchFilters.location) {
			filtered = filtered.filter(apt => 
				apt.location.toLowerCase().includes(searchFilters.location.toLowerCase())
			);
		}

		if (searchFilters.priceRange !== 'all') {
			const [min, max] = searchFilters.priceRange.split('-').map(Number);
			filtered = filtered.filter(apt => apt.price >= min && (max ? apt.price <= max : true));
		}

		setFilteredApartments(filtered);
	}, [searchFilters, apartments]);

	const renderApartmentCard = (apartment) => (
		<div key={apartment.id} className='group card-ultra hover:shadow-modern-2xl transition-all duration-700 border border-white/30 hover:border-purple-200/50 transform hover:-translate-y-3 hover:scale-105 relative overflow-hidden'>
			{/* Card Background Effect */}
			<div className='absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700'></div>
			
			<div className='relative'>
				<div className='relative overflow-hidden rounded-t-3xl'>
					<img
						src={apartment.images[0]}
						alt={apartment.title}
						className='w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700'
					/>
					{/* Image Overlay */}
					<div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80'></div>
					
					{/* Top Badges */}
					<div className='absolute top-6 left-6'>
						{apartment.verified && (
							<div className='glass-ultra bg-green-500/20 border-green-400/30 text-green-100 px-4 py-2 rounded-2xl text-sm font-bold flex items-center backdrop-blur-xl shadow-glow'>
								<Star className='w-4 h-4 mr-2 fill-current text-green-400' />
								Verified ✓
							</div>
						)}
					</div>
					
					{/* Action Buttons */}
					<div className='absolute top-6 right-6 flex space-x-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0'>
						<button className='glass-ultra hover:bg-white/30 p-3 rounded-2xl transition-all duration-300 transform hover:scale-110 backdrop-blur-xl shadow-modern'>
							<Heart className='w-5 h-5 text-white hover:text-red-400 transition-colors' />
						</button>
						<button className='glass-ultra hover:bg-white/30 p-3 rounded-2xl transition-all duration-300 transform hover:scale-110 backdrop-blur-xl shadow-modern'>
							<Eye className='w-5 h-5 text-white' />
						</button>
					</div>
					
					{/* Availability Badge */}
					<div className='absolute bottom-6 left-6 glass-ultra text-white px-4 py-2 rounded-2xl text-sm font-bold backdrop-blur-xl border border-white/20'>
						🏠 {apartment.roomsAvailable} of {apartment.totalRooms} rooms available
					</div>
				</div>

				<div className='p-8 relative z-10'>
					{/* Header */}
					<div className='flex justify-between items-start mb-6'>
						<div className='flex-1'>
							<h3 className='text-2xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300'>
								{apartment.title}
							</h3>
							<div className='flex items-center text-gray-600 mb-4'>
								<MapPin className='w-5 h-5 mr-2 text-purple-500' />
								<span className='text-base font-medium'>{apartment.location}</span>
							</div>
							<div className='flex items-center'>
								<div className='flex items-center bg-gradient-to-r from-amber-100 to-yellow-100 px-4 py-2 rounded-2xl shadow-modern'>
									<Star className='w-4 h-4 mr-2 fill-current text-amber-500' />
									<span className='text-sm font-bold text-amber-700'>{apartment.rating}</span>
									<span className='text-xs text-amber-600 ml-1'>(128 reviews)</span>
								</div>
							</div>
						</div>
						<div className='text-right ml-6'>
							<div className='text-4xl font-bold text-gradient mb-1'>£{apartment.price}</div>
							<div className='text-sm text-gray-500 font-medium mb-1'>per room/month</div>
							<div className='text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full'>
								Total: £{apartment.totalRent}
							</div>
						</div>
					</div>

					{/* Property Stats */}
					<div className='grid grid-cols-3 gap-4 mb-8'>
						<div className='text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl hover:shadow-modern transition-all duration-300 transform hover:-translate-y-1'>
							<Bed className='w-7 h-7 mx-auto mb-2 text-purple-500' />
							<span className='text-sm font-bold text-gray-700'>{apartment.totalRooms} bed</span>
						</div>
						<div className='text-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl hover:shadow-modern transition-all duration-300 transform hover:-translate-y-1'>
							<Bath className='w-7 h-7 mx-auto mb-2 text-blue-500' />
							<span className='text-sm font-bold text-gray-700'>{apartment.bathrooms} bath</span>
						</div>
						<div className='text-center p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl hover:shadow-modern transition-all duration-300 transform hover:-translate-y-1'>
							<Square className='w-7 h-7 mx-auto mb-2 text-pink-500' />
							<span className='text-sm font-bold text-gray-700'>{apartment.sqft} sqft</span>
						</div>
					</div>

					{/* Availability Date */}
					<div className='mb-6'>
						<div className='flex items-center text-sm text-gray-600 mb-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl'>
							<Calendar className='w-5 h-5 mr-3 text-green-500' />
							<span className='font-bold'>Available from: {new Date(apartment.moveInDate).toLocaleDateString('en-GB', { 
								weekday: 'long', 
								year: 'numeric', 
								month: 'long', 
								day: 'numeric' 
							})}</span>
						</div>
						<p className='text-gray-600 leading-relaxed line-clamp-2'>{apartment.description}</p>
					</div>

					{/* Amenities */}
					<div className='mb-8'>
						<div className='flex flex-wrap gap-2'>
							{apartment.amenities.slice(0, 3).map((amenity, index) => (
								<span
									key={index}
									className='bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 rounded-2xl text-sm font-bold hover:shadow-modern transition-all duration-300 transform hover:-translate-y-1'
								>
									✨ {amenity}
								</span>
							))}
							{apartment.amenities.length > 3 && (
								<span className='bg-gradient-to-r from-gray-100 to-gray-200 text-gray-600 px-4 py-2 rounded-2xl text-sm font-bold hover:shadow-modern transition-all duration-300 transform hover:-translate-y-1'>
									+{apartment.amenities.length - 3} more
								</span>
							)}
						</div>
					</div>

					{/* Footer */}
					<div className='flex items-center justify-between pt-6 border-t border-gray-100'>
						<div className='flex items-center text-sm text-gray-600'>
							<div className='w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3'>
								<Users className='w-4 h-4 text-white' />
							</div>
							<div>
								<span className='font-bold text-gray-700'>by {apartment.landlord}</span>
								<div className='text-xs text-gray-500'>Verified Property Manager</div>
							</div>
						</div>
						<Link
							to={`/apartment/${apartment.id}`}
							className='btn-primary px-8 py-3 font-bold transform hover:scale-105 transition-all duration-300 shadow-glow hover:shadow-glow-lg'
						>
							View Details ✨
						</Link>
					</div>
				</div>
			</div>
		</div>
	);

	return (
		<div className='min-h-screen bg-gradient-to-br from-purple-25 via-pink-25 to-blue-25 relative overflow-hidden'>
			{/* Enhanced Background */}
			<div className='absolute inset-0 overflow-hidden pointer-events-none'>
				<div className='absolute -top-60 -right-60 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float'></div>
				<div className='absolute -bottom-60 -left-60 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-float' style={{animationDelay: '2s'}}></div>
				<div className='absolute top-1/3 left-1/3 w-80 h-80 bg-gradient-to-br from-pink-400/10 to-purple-400/10 rounded-full blur-3xl animate-float' style={{animationDelay: '4s'}}></div>
				<div className='absolute top-2/3 right-1/3 w-72 h-72 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-3xl animate-float' style={{animationDelay: '6s'}}></div>
			</div>

			<Header />
			
			<div className='container mx-auto px-4 py-12 relative z-10'>
				{/* Enhanced Hero Section */}
				<div className='text-center mb-16'>
					<div className='inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl mb-8 shadow-glow animate-pulse-glow'>
						<span className='text-3xl animate-bounce-gentle'>🏠</span>
					</div>
					<h1 className='text-7xl font-black text-gradient-rainbow mb-8 animate-fade-in leading-tight'>
						Find Your Perfect
						<br />
						<span className='inline-flex items-center'>
							Dream Home
							<span className='ml-4 animate-bounce-gentle text-6xl'>✨</span>
						</span>
					</h1>
					<p className='text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium'>
						Discover amazing apartments and connect with verified landlords and roommates in a modern, seamless experience that feels like magic
					</p>
					
					{/* Quick Stats */}
					<div className='flex justify-center space-x-12 mt-12'>
						<div className='text-center'>
							<div className='text-4xl font-black text-gradient mb-2'>1,000+</div>
							<div className='text-sm text-gray-600 font-bold'>Properties</div>
						</div>
						<div className='text-center'>
							<div className='text-4xl font-black text-gradient mb-2'>50K+</div>
							<div className='text-sm text-gray-600 font-bold'>Happy Tenants</div>
						</div>
						<div className='text-center'>
							<div className='text-4xl font-black text-gradient mb-2'>99%</div>
							<div className='text-sm text-gray-600 font-bold'>Satisfaction</div>
						</div>
					</div>
				</div>

				{/* Enhanced Search Filters */}
				<div className='glass-ultra rounded-3xl p-10 mb-16 max-w-6xl mx-auto shadow-modern-2xl border border-white/30 backdrop-blur-xl'>
					<div className='flex items-center justify-between mb-8'>
						<h2 className='text-2xl font-bold text-gradient flex items-center'>
							<Search className='w-6 h-6 mr-3' />
							Find Your Perfect Match
						</h2>
						<button 
							onClick={() => setShowFilters(!showFilters)}
							className='btn-glass px-6 py-3 flex items-center space-x-2'
						>
							<SlidersHorizontal className='w-5 h-5' />
							<span className='font-bold'>Filters</span>
						</button>
					</div>
					
					<div className='grid md:grid-cols-4 gap-6'>
						{/* Location */}
						<div className='form-group'>
							<label className='form-label flex items-center'>
								<MapPin className='w-4 h-4 mr-2 text-purple-500' />
								Location
							</label>
							<div className='relative'>
								<input
									type='text'
									value={searchFilters.location}
									onChange={(e) => setSearchFilters({...searchFilters, location: e.target.value})}
									placeholder='Enter neighborhood...'
									className='input-modern pl-12 bg-white/70'
								/>
								<MapPin className='absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
							</div>
						</div>
						
						{/* Price Range */}
						<div className='form-group'>
							<label className='form-label flex items-center'>
								<DollarSign className='w-4 h-4 mr-2 text-purple-500' />
								Price Range
							</label>
							<select
								value={searchFilters.priceRange}
								onChange={(e) => setSearchFilters({...searchFilters, priceRange: e.target.value})}
								className='input-modern bg-white/70'
							>
								<option value='all'>All Prices</option>
								<option value='500-800'>£500 - £800</option>
								<option value='800-1000'>£800 - £1000</option>
								<option value='1000-1200'>£1000 - £1200</option>
								<option value='1200'>£1200+</option>
							</select>
						</div>
						
						{/* Room Type */}
						<div className='form-group'>
							<label className='form-label flex items-center'>
								<Bed className='w-4 h-4 mr-2 text-purple-500' />
								Room Type
							</label>
							<select
								value={searchFilters.roomType}
								onChange={(e) => setSearchFilters({...searchFilters, roomType: e.target.value})}
								className='input-modern bg-white/70'
							>
								<option value='all'>All Types</option>
								<option value='studio'>Studio</option>
								<option value='1br'>1 Bedroom</option>
								<option value='2br'>2 Bedroom</option>
								<option value='3br'>3+ Bedroom</option>
							</select>
						</div>
						
						{/* Move-in Date */}
						<div className='form-group'>
							<label className='form-label flex items-center'>
								<Calendar className='w-4 h-4 mr-2 text-purple-500' />
								Move-in Date
							</label>
							<input
								type='date'
								value={searchFilters.moveInDate}
								onChange={(e) => setSearchFilters({...searchFilters, moveInDate: e.target.value})}
								className='input-modern bg-white/70'
							/>
						</div>
					</div>
					
					{/* Advanced Filters (Show/Hide) */}
					{showFilters && (
						<div className='mt-8 pt-8 border-t border-white/20 animate-slide-in'>
							<div className='grid md:grid-cols-3 gap-6'>
								<div className='form-group'>
									<label className='form-label'>Property Type</label>
									<select className='input-modern bg-white/70'>
										<option>All Properties</option>
										<option>Apartment</option>
										<option>House</option>
										<option>Studio</option>
									</select>
								</div>
								<div className='form-group'>
									<label className='form-label'>Amenities</label>
									<select className='input-modern bg-white/70'>
										<option>Any Amenities</option>
										<option>Parking</option>
										<option>Gym</option>
										<option>WiFi</option>
									</select>
								</div>
								<div className='form-group'>
									<label className='form-label'>Furnished</label>
									<select className='input-modern bg-white/70'>
										<option>Any</option>
										<option>Furnished</option>
										<option>Unfurnished</option>
										<option>Partially Furnished</option>
									</select>
								</div>
							</div>
						</div>
					)}
				</div>

				{/* Results Header */}
				<div className='flex justify-between items-center mb-12 max-w-7xl mx-auto'>
					<div>
						<h2 className='text-4xl font-black text-gradient-rainbow mb-2'>
							{filteredApartments.length === 0 
								? 'Ready for amazing homes ✨' 
								: `${filteredApartments.length} amazing homes found ✨`
							}
						</h2>
						<p className='text-gray-600 text-lg'>Perfectly curated properties just for you</p>
					</div>
					{filteredApartments.length > 0 && (
						<div className='flex items-center space-x-4'>
							<span className='text-sm font-bold text-gray-600'>Sort by:</span>
							<select className='input-modern min-w-0 text-sm py-3 bg-white/70'>
								<option>Price: Low to High</option>
								<option>Price: High to Low</option>
								<option>Move-in Date</option>
								<option>Rating ⭐</option>
								<option>Newest First</option>
							</select>
						</div>
					)}
				</div>

				{/* Enhanced Loading State */}
				{loading ? (
					<div className='flex flex-col items-center justify-center py-24'>
						<div className='relative'>
							<div className='animate-spin rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-8'></div>
							<div className='absolute inset-0 animate-ping rounded-full h-16 w-16 border-4 border-purple-300 opacity-20'></div>
						</div>
						<h3 className='text-2xl font-bold text-gradient mb-2'>Finding Your Perfect Home</h3>
						<p className='text-gray-600 animate-pulse'>Searching through thousands of amazing properties...</p>
					</div>
				) : filteredApartments.length > 0 ? (
					<>
						{/* Apartments Grid */}
						<div className='grid lg:grid-cols-2 xl:grid-cols-3 gap-10 max-w-7xl mx-auto mb-16'>
							{filteredApartments.map(renderApartmentCard)}
						</div>
						
						{/* Load More Button */}
						<div className='text-center'>
							<button className='btn-primary px-12 py-4 text-lg font-bold shadow-glow hover:shadow-glow-lg transform hover:scale-105 transition-all duration-500'>
								Load More Amazing Homes ✨
							</button>
						</div>
					</>
				) : (
					/* Enhanced Empty State */
					<div className='text-center py-24 max-w-3xl mx-auto'>
						<div className='glass-ultra rounded-3xl p-16 border border-white/30 backdrop-blur-xl shadow-modern-2xl'>
							<div className='text-8xl mb-8 animate-bounce-gentle'>🏠</div>
							<h3 className='text-4xl font-black text-gradient-rainbow mb-6'>
								{apartments.length === 0 ? 'No Properties Available Yet' : 'No matches found'}
							</h3>
							<p className='text-xl text-gray-600 mb-10 leading-relaxed'>
								{apartments.length === 0 
									? 'Landlords are busy adding amazing properties to our platform. Check back soon or try adjusting your search filters!'
									: 'Try adjusting your search filters to find more properties that match your dreams.'
								}
							</p>
							<div className='space-y-6'>
								<div className='flex justify-center space-x-8 text-sm text-gray-500 mb-8'>
									<div className='flex items-center'>
										<span className='w-2 h-2 bg-green-400 rounded-full mr-2'></span>
										Verified Properties
									</div>
									<div className='flex items-center'>
										<span className='w-2 h-2 bg-blue-400 rounded-full mr-2'></span>
										Instant Booking
									</div>
									<div className='flex items-center'>
										<span className='w-2 h-2 bg-purple-400 rounded-full mr-2'></span>
										24/7 Support
									</div>
								</div>
								<Link
									to="/auth"
									className='btn-primary px-10 py-4 text-lg font-bold shadow-glow hover:shadow-glow-lg inline-flex items-center space-x-3'
								>
									<span>🏢 Sign up as Landlord</span>
								</Link>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default HomePage;
