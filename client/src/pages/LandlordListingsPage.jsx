import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { useAuthStore } from '../store/useAuthStore';
import { 
	Plus, 
	Edit, 
	Trash2, 
	Eye, 
	MapPin, 
	Calendar, 
	DollarSign,
	Users,
	Star,
	MoreVertical
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from '../lib/axios';
import toast from 'react-hot-toast';

const LandlordListingsPage = () => {
	const { authUser } = useAuthStore();
	const [listings, setListings] = useState([]);
	const [loading, setLoading] = useState(true);
	const [selectedListing, setSelectedListing] = useState(null);
	const [showDeleteModal, setShowDeleteModal] = useState(false);

	useEffect(() => {
		fetchListings();
	}, []);

	const fetchListings = async () => {
		try {
			const response = await axios.get('/api/listings/landlord/my-listings');
			if (response.data.success) {
				setListings(response.data.listings);
			}
		} catch (error) {
			console.error('Error fetching listings:', error);
			toast.error('Failed to fetch listings');
		} finally {
			setLoading(false);
		}
	};

	const handleDeleteListing = async (listingId) => {
		try {
			const response = await axios.delete(`/api/listings/${listingId}`);
			if (response.data.success) {
				setListings(prev => prev.filter(listing => listing._id !== listingId));
				toast.success('Listing deleted successfully');
				setShowDeleteModal(false);
				setSelectedListing(null);
			}
		} catch (error) {
			console.error('Error deleting listing:', error);
			toast.error('Failed to delete listing');
		}
	};

	const getStatusColor = (status) => {
		switch (status) {
			case 'available':
				return 'bg-green-100 text-green-800';
			case 'pending':
				return 'bg-yellow-100 text-yellow-800';
			case 'rented':
				return 'bg-red-100 text-red-800';
			default:
				return 'bg-gray-100 text-gray-800';
		}
	};

	const getCurrencySymbol = (currency) => {
		switch (currency) {
			case 'GBP':
				return '£';
			case 'USD':
				return '$';
			case 'EUR':
				return '€';
			default:
				return '£';
		}
	};

	const formatDate = (dateString) => {
		return new Date(dateString).toLocaleDateString('en-GB');
	};

	// Redirect if not a landlord
	if (!authUser || authUser.userType !== 'landlord') {
		return (
			<div className='min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center'>
				<div className='text-center'>
					<h1 className='text-2xl font-bold text-gray-800 mb-4'>Access Denied</h1>
					<p className='text-gray-600 mb-6'>Only landlords can access this page.</p>
					<Link to='/' className='bg-amber-500 text-white px-6 py-2 rounded-lg'>
						Go Home
					</Link>
				</div>
			</div>
		);
	}

	if (loading) {
		return (
			<div className='min-h-screen bg-gradient-to-br from-amber-50 to-orange-50'>
				<Header />
				<div className='flex items-center justify-center h-96'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500'></div>
				</div>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-amber-50 to-orange-50'>
			<Header />
			
			<div className='container mx-auto px-4 py-8'>
				{/* Header */}
				<div className='flex justify-between items-center mb-8'>
					<div>
						<h1 className='text-3xl font-bold text-gray-800'>My Listings</h1>
						<p className='text-gray-600 mt-2'>Manage your property listings</p>
					</div>
					<Link
						to='/landlord/create-listing'
						className='bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center'
					>
						<Plus className='w-5 h-5 mr-2' />
						Create New Listing
					</Link>
				</div>

				{/* Stats Cards */}
				<div className='grid md:grid-cols-4 gap-6 mb-8'>
					<div className='bg-white rounded-2xl p-6 shadow-lg'>
						<div className='flex items-center justify-between'>
							<div>
								<p className='text-sm text-gray-600'>Total Listings</p>
								<p className='text-2xl font-bold text-gray-800'>{listings.length}</p>
							</div>
							<div className='bg-blue-100 p-3 rounded-full'>
								<Eye className='w-6 h-6 text-blue-600' />
							</div>
						</div>
					</div>
					<div className='bg-white rounded-2xl p-6 shadow-lg'>
						<div className='flex items-center justify-between'>
							<div>
								<p className='text-sm text-gray-600'>Available</p>
								<p className='text-2xl font-bold text-green-600'>
									{listings.filter(l => l.status === 'available').length}
								</p>
							</div>
							<div className='bg-green-100 p-3 rounded-full'>
								<Users className='w-6 h-6 text-green-600' />
							</div>
						</div>
					</div>
					<div className='bg-white rounded-2xl p-6 shadow-lg'>
						<div className='flex items-center justify-between'>
							<div>
								<p className='text-sm text-gray-600'>Pending</p>
								<p className='text-2xl font-bold text-yellow-600'>
									{listings.filter(l => l.status === 'pending').length}
								</p>
							</div>
							<div className='bg-yellow-100 p-3 rounded-full'>
								<Calendar className='w-6 h-6 text-yellow-600' />
							</div>
						</div>
					</div>
					<div className='bg-white rounded-2xl p-6 shadow-lg'>
						<div className='flex items-center justify-between'>
							<div>
								<p className='text-sm text-gray-600'>Total Views</p>
								<p className='text-2xl font-bold text-amber-600'>
									{listings.reduce((total, listing) => total + listing.viewCount, 0)}
								</p>
							</div>
							<div className='bg-amber-100 p-3 rounded-full'>
								<Star className='w-6 h-6 text-amber-600' />
							</div>
						</div>
					</div>
				</div>

				{/* Listings Grid */}
				{listings.length === 0 ? (
					<div className='text-center py-12'>
						<div className='bg-white rounded-2xl p-12 shadow-lg max-w-md mx-auto'>
							<Plus className='w-16 h-16 text-gray-300 mx-auto mb-4' />
							<h3 className='text-xl font-semibold text-gray-800 mb-2'>No listings yet</h3>
							<p className='text-gray-600 mb-6'>Create your first property listing to get started.</p>
							<Link
								to='/landlord/create-listing'
								className='bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors inline-flex items-center'
							>
								<Plus className='w-5 h-5 mr-2' />
								Create Listing
							</Link>
						</div>
					</div>
				) : (
					<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
						{listings.map((listing) => (
							<div key={listing._id} className='bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300'>
								<div className='relative'>
									<img
										src={listing.images[0] || '/public/female/1.jpg'}
										alt={listing.title}
										className='w-full h-48 object-cover'
									/>
									<div className='absolute top-4 left-4'>
										<span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(listing.status)}`}>
											{listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
										</span>
									</div>
									<div className='absolute top-4 right-4'>
										<div className='relative'>
											<button
												onClick={() => setSelectedListing(selectedListing === listing._id ? null : listing._id)}
												className='bg-white/80 hover:bg-white p-2 rounded-full transition-colors'
											>
												<MoreVertical className='w-4 h-4' />
											</button>
											{selectedListing === listing._id && (
												<div className='absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-10 border'>
													<Link
														to={`/landlord/edit-listing/${listing._id}`}
														className='flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
													>
														<Edit className='w-4 h-4 mr-2' />
														Edit Listing
													</Link>
													<button
														onClick={() => {
															setShowDeleteModal(true);
															setSelectedListing(listing._id);
														}}
														className='w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50'
													>
														<Trash2 className='w-4 h-4 mr-2' />
														Delete Listing
													</button>
												</div>
											)}
										</div>
									</div>
									<div className='absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm'>
										{listing.roomsAvailable} of {listing.totalRooms} rooms available
									</div>
								</div>

								<div className='p-6'>
									<div className='flex justify-between items-start mb-3'>
										<div className='flex-1'>
											<h3 className='text-lg font-bold text-gray-800 mb-1'>{listing.title}</h3>
											<div className='flex items-center text-gray-600 mb-2'>
												<MapPin className='w-4 h-4 mr-1' />
												<span className='text-sm'>{listing.address.city}</span>
											</div>
										</div>
										<div className='text-right'>
											<div className='text-xl font-bold text-amber-600'>
												{getCurrencySymbol(listing.currency)}{listing.price}
											</div>
											<div className='text-xs text-gray-500'>per room/month</div>
										</div>
									</div>

									<div className='grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600'>
										<div className='flex items-center'>
											<Eye className='w-4 h-4 mr-1' />
											<span>{listing.viewCount} views</span>
										</div>
										<div className='flex items-center'>
											<Users className='w-4 h-4 mr-1' />
											<span>{listing.interestedTenants?.length || 0} interested</span>
										</div>
									</div>

									<div className='flex items-center justify-between text-sm text-gray-600 mb-4'>
										<div className='flex items-center'>
											<Calendar className='w-4 h-4 mr-1' />
											<span>Available: {formatDate(listing.availabilityDate)}</span>
										</div>
									</div>

									<div className='pt-4 border-t border-gray-100'>
										<Link
											to={`/listing/${listing._id}`}
											className='w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-medium transition-colors text-center block'
										>
											View Details
										</Link>
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</div>

			{/* Delete Confirmation Modal */}
			{showDeleteModal && (
				<div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
					<div className='bg-white rounded-2xl p-6 max-w-md w-full mx-4'>
						<h3 className='text-xl font-bold text-gray-800 mb-4'>Delete Listing</h3>
						<p className='text-gray-600 mb-6'>
							Are you sure you want to delete this listing? This action cannot be undone.
						</p>
						<div className='flex space-x-4'>
							<button
								onClick={() => {
									setShowDeleteModal(false);
									setSelectedListing(null);
								}}
								className='flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50'
							>
								Cancel
							</button>
							<button
								onClick={() => handleDeleteListing(selectedListing)}
								className='flex-1 py-2 px-4 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600'
							>
								Delete
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default LandlordListingsPage;
