import { useState } from "react";
import { Header } from "../components/Header";
import { MapPin, Calendar, DollarSign, Search, Users, Shield, Home, CheckCircle, Star, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSearchStore } from "../store/useSearchStore";

const SearchPage = () => {
	const [location, setLocation] = useState("");
	const [destination, setDestination] = useState("");
	const [moveInDate, setMoveInDate] = useState("");
	const [budget, setBudget] = useState("");
	const navigate = useNavigate();
	const { updateSearchCriteria } = useSearchStore();

	const handleSearch = (e) => {
		e.preventDefault();
		// Save search criteria to store
		updateSearchCriteria({ location, destination, moveInDate, budget });
		console.log({ location, destination, moveInDate, budget });
		// Navigate to the browse/swipe page
		navigate("/browse");
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-amber-50 to-orange-50'>
			<Header />
			
			<div className='container mx-auto px-4 py-8'>
				{/* Hero Section */}
				<div className='text-center mb-8'>
					<h1 className='text-6xl font-bold text-gray-800 mb-4'>
						New way to find <span className='text-amber-600'>roommates</span>
					</h1>
					<p className='text-xl text-gray-600 max-w-2xl mx-auto mb-6'>
						Discover verified roommates and perfect living spaces. Join thousands who found their home.
					</p>
					<div className='flex items-center justify-center space-x-2 text-amber-600'>
						<Users className='w-5 h-5' />
						<span className='font-semibold'>Over 4,000 people found their perfect place</span>
					</div>
				</div>

				{/* Sticky Rounded Search Form Container */}
				<div className='sticky top-4 z-10 mb-16'>
					<div className='max-w-3xl mx-auto bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-8'>
						<form onSubmit={handleSearch} className='space-y-6'>
							{/* Location Section */}
							<div className='grid md:grid-cols-2 gap-6'>
								<div>
									<label className='flex items-center text-lg font-semibold text-gray-700 mb-3'>
										<MapPin className='w-5 h-5 mr-2 text-amber-600' />
										Current Location
									</label>
									<input
										type='text'
										value={location}
										onChange={(e) => setLocation(e.target.value)}
										placeholder='Enter your current city or area'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-lg'
										required
									/>
								</div>

								<div>
									<label className='flex items-center text-lg font-semibold text-gray-700 mb-3'>
										<Search className='w-5 h-5 mr-2 text-amber-600' />
										Search Destination
									</label>
									<input
										type='text'
										value={destination}
										onChange={(e) => setDestination(e.target.value)}
										placeholder='Where do you want to live?'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-lg'
										required
									/>
								</div>
							</div>

							{/* Move-in Date */}
							<div>
								<label className='flex items-center text-lg font-semibold text-gray-700 mb-3'>
									<Calendar className='w-5 h-5 mr-2 text-amber-600' />
									Move-in Date
								</label>
								<input
									type='date'
									value={moveInDate}
									onChange={(e) => setMoveInDate(e.target.value)}
									className='w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-lg'
									required
								/>
							</div>

							{/* Budget */}
							<div>
								<label className='flex items-center text-lg font-semibold text-gray-700 mb-3'>
									<DollarSign className='w-5 h-5 mr-2 text-amber-600' />
									Room Budget (Monthly)
								</label>
								<div className='flex items-center space-x-4'>
									<select
										value={budget}
										onChange={(e) => setBudget(e.target.value)}
										className='flex-1 md:w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-lg bg-white'
										required
									>
										<option value=''>Select your budget</option>
										{Array.from({ length: 56 }, (_, i) => {
											const amount = 500 + i * 100;
											return (
												<option key={amount} value={amount}>
													${amount}
												</option>
											);
										})}
									</select>
									<span className='text-lg text-gray-600'>per month</span>
								</div>
							</div>

							{/* Search Button */}
							<div className='text-center pt-4'>
								<button
									type='submit'
									className='bg-gradient-to-r from-amber-500 to-orange-500 text-white px-10 py-3 rounded-full text-lg font-semibold hover:from-amber-600 hover:to-orange-600 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center mx-auto'
								>
									Find Perfect Roommates
									<ArrowRight className='w-5 h-5 ml-2' />
								</button>
							</div>
						</form>
					</div>
				</div>

				{/* How It Works Section */}
				<div className='mb-20'>
					<h2 className='text-4xl font-bold text-center text-gray-800 mb-16'>How It Works</h2>
					<div className='max-w-6xl mx-auto'>
						{/* Step 1 */}
						<div className='grid md:grid-cols-2 gap-12 items-center mb-20'>
							<div>
								<div className='flex items-center mb-6'>
									<div className='bg-amber-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mr-4'>
										01
									</div>
									<h3 className='text-2xl font-bold text-gray-800'>Create Your Profile & Get Verified</h3>
								</div>
								<p className='text-lg text-gray-600 mb-4'>
									Build your profile and go through our verification process. We ensure everyone is genuine - no fake profiles, no sketchy people.
								</p>
								<div className='flex items-center text-amber-600'>
									<Shield className='w-5 h-5 mr-2' />
									<span className='font-semibold'>100% verified members only</span>
								</div>
							</div>
							<div className='bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-8 text-center'>
								<Shield className='w-20 h-20 text-amber-600 mx-auto mb-4' />
								<h4 className='text-xl font-semibold text-gray-800 mb-2'>Safety First</h4>
								<p className='text-gray-600'>Every member goes through identity verification</p>
							</div>
						</div>

						{/* Step 2 */}
						<div className='grid md:grid-cols-2 gap-12 items-center mb-20'>
							<div className='order-2 md:order-1'>
								<div className='grid grid-cols-2 gap-4'>
									{[
										{ price: '$1200', moveIn: '2 Feb', highlight: true },
										{ price: '$1000', moveIn: '24 Dec', highlight: false },
										{ price: '$1000', moveIn: '24 Dec', highlight: false },
										{ price: '$1200', moveIn: '2 Feb', highlight: true },
									].map((room, index) => (
										<div
											key={index}
											className={`p-4 rounded-xl border-2 transition-all ${
												room.highlight
													? 'border-amber-400 bg-amber-50 shadow-lg'
													: 'border-gray-200 bg-white hover:border-amber-300'
											}`}
										>
											<div className='text-lg font-bold text-gray-800'>{room.price}</div>
											<div className='text-sm text-gray-600'>Move in: {room.moveIn}</div>
											<div className='w-full h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mt-2'></div>
										</div>
									))}
								</div>
							</div>
							<div className='order-1 md:order-2'>
								<div className='flex items-center mb-6'>
									<div className='bg-amber-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mr-4'>
										02
									</div>
									<h3 className='text-2xl font-bold text-gray-800'>Find Your Perfect Match</h3>
								</div>
								<p className='text-lg text-gray-600 mb-4'>
									Browse through curated listings and compatible roommates. Our smart matching considers your lifestyle, budget, and preferences.
								</p>
								<div className='flex items-center text-amber-600'>
									<Home className='w-5 h-5 mr-2' />
									<span className='font-semibold'>Thousands of verified listings</span>
								</div>
							</div>
						</div>

						{/* Step 3 */}
						<div className='grid md:grid-cols-2 gap-12 items-center'>
							<div>
								<div className='flex items-center mb-6'>
									<div className='bg-amber-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mr-4'>
										03
									</div>
									<h3 className='text-2xl font-bold text-gray-800'>Book Viewing & Move In</h3>
								</div>
								<p className='text-lg text-gray-600 mb-4'>
									Schedule viewings, meet potential roommates, and secure your room. Our platform makes the entire process seamless and secure.
								</p>
								<div className='flex items-center text-amber-600'>
									<CheckCircle className='w-5 h-5 mr-2' />
									<span className='font-semibold'>Secure booking & payment protection</span>
								</div>
							</div>
							<div className='bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 text-center'>
								<CheckCircle className='w-20 h-20 text-green-600 mx-auto mb-4' />
								<h4 className='text-xl font-semibold text-gray-800 mb-2'>Move In Ready</h4>
								<p className='text-gray-600'>Complete the process and start your new chapter</p>
							</div>
						</div>
					</div>
				</div>

				{/* Stats Section */}
				<div className='bg-white/80 backdrop-blur-sm rounded-2xl p-8 mb-16 max-w-4xl mx-auto'>
					<div className='grid md:grid-cols-3 gap-8 text-center'>
						<div>
							<div className='text-3xl font-bold text-amber-600 mb-2'>4,000+</div>
							<div className='text-gray-700 font-semibold'>Happy Residents</div>
						</div>
						<div>
							<div className='text-3xl font-bold text-amber-600 mb-2'>500+</div>
							<div className='text-gray-700 font-semibold'>Verified Properties</div>
						</div>
						<div>
							<div className='text-3xl font-bold text-amber-600 mb-2'>98%</div>
							<div className='text-gray-700 font-semibold'>Success Rate</div>
						</div>
					</div>
				</div>

				{/* Call to Action */}
				<div className='text-center mb-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-12 text-white max-w-4xl mx-auto'>
					<h2 className='text-3xl font-bold mb-4'>Get your friends on the app and search even faster</h2>
					<p className='text-xl mb-6 opacity-90'>
						Invite your friends to join and discover amazing roommate opportunities together
					</p>
					<button className='bg-white text-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors'>
						Invite Friends
					</button>
				</div>

				{/* Features Section */}
				<div className='grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16'>
					<div className='text-center'>
						<div className='bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4'>
							<MapPin className='w-8 h-8 text-amber-600' />
						</div>
						<h3 className='text-xl font-semibold text-gray-800 mb-2'>Location Based</h3>
						<p className='text-gray-600'>Find roommates in your preferred area or near your workplace/school.</p>
					</div>

					<div className='text-center'>
						<div className='bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4'>
							<DollarSign className='w-8 h-8 text-amber-600' />
						</div>
						<h3 className='text-xl font-semibold text-gray-800 mb-2'>Budget Friendly</h3>
						<p className='text-gray-600'>Set your budget and find roommates who match your financial preferences.</p>
					</div>

					<div className='text-center'>
						<div className='bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4'>
							<Calendar className='w-8 h-8 text-amber-600' />
						</div>
						<h3 className='text-xl font-semibold text-gray-800 mb-2'>Timeline Match</h3>
						<p className='text-gray-600'>Connect with people who have similar move-in dates and availability.</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SearchPage;
