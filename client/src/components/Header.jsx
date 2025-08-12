import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Link, useLocation } from "react-router-dom";
import { Flame, User, LogOut, Menu, Home, Heart, MessageCircle, Users, Settings, Building, Plus, List, X } from "lucide-react";

export const Header = () => {
	const { authUser, logout } = useAuthStore();
	const [dropdownOpen, setDropdownOpen] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const location = useLocation();
	const dropdownRef = useRef(null);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setDropdownOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const isActive = (path) => location.pathname === path;

	const navItems = [
		{ path: '/', icon: Home, label: 'Flats', description: 'Browse apartments', gradient: 'from-blue-500 to-purple-500' },
		{ path: '/browse', icon: Users, label: 'People', description: 'Find roommates', gradient: 'from-purple-500 to-pink-500' },
		{ path: '/likes', icon: Heart, label: 'Likes', description: 'Your connections', gradient: 'from-pink-500 to-red-500' },
		{ path: '/chat', icon: MessageCircle, label: 'Messages', description: 'Your chats', gradient: 'from-green-500 to-blue-500' },
	];

	return (
		<>
			<header className='glass-ultra shadow-modern-xl sticky top-0 z-50 border-b border-white/20 backdrop-blur-xl'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='flex justify-between items-center py-4'>
						{/* Logo */}
						<div className='flex items-center'>
							<Link to='/' className='flex items-center space-x-3 group'>
								<div className='relative'>
									<div className='w-10 h-10 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-500 group-hover:scale-110'>
										<Flame className='w-6 h-6 text-white animate-bounce-gentle' />
									</div>
									<div className='absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-20 animate-pulse-glow'></div>
								</div>
								<div className='hidden sm:block'>
									<span className='text-2xl font-bold text-gradient-rainbow group-hover:scale-105 transition-transform duration-300'>
										Roommate Finder
									</span>
									<div className='text-xs text-gray-500 font-medium'>Find your perfect match ✨</div>
								</div>
							</Link>
						</div>

						{/* Desktop Navigation */}
						<div className='hidden md:flex items-center space-x-2'>
							{authUser ? (
								<>
									{navItems.map((item) => {
										const Icon = item.icon;
										const active = isActive(item.path);
										return (
											<Link
												key={item.path}
												to={item.path}
												className={`group relative px-6 py-3 rounded-2xl transition-all duration-500 flex items-center space-x-3 transform hover:scale-105 overflow-hidden ${
													active
														? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-glow'
														: 'text-gray-700 hover:bg-white/60 hover:text-purple-600 glass-morphism'
												}`}
											>
												{/* Background effect */}
												<div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl`}></div>
												
												<Icon size={20} className={`transition-all duration-500 relative z-10 ${
													active ? 'text-white' : 'group-hover:scale-110 group-hover:rotate-12'
												}`} />
												<span className='font-bold relative z-10'>{item.label}</span>
												
												{/* Modern Tooltip */}
												<div className='absolute bottom-full mb-4 left-1/2 transform -translate-x-1/2 glass-ultra text-white text-xs rounded-xl px-4 py-3 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none whitespace-nowrap shadow-modern-xl border border-white/20 backdrop-blur-xl'>
													<div className='font-semibold'>{item.description}</div>
													<div className='text-xs text-gray-300 mt-1'>Click to navigate</div>
													<div className='absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/20'></div>
												</div>
											</Link>
										);
									})}
									
									{/* Modern Account Dropdown */}
									<div className='relative ml-6' ref={dropdownRef}>
										<button
											onClick={() => setDropdownOpen(!dropdownOpen)}
											className='flex items-center space-x-3 focus:outline-none glass-morphism hover:bg-white/60 rounded-2xl px-4 py-3 transition-all duration-500 transform hover:scale-105 shadow-modern-lg group border border-white/20'
										>
											<div className='relative'>
												<img
													src={authUser.image || "/avatar.png"}
													alt={authUser.name}
													className='w-10 h-10 rounded-full object-cover ring-2 ring-purple-500/30 shadow-modern'
												/>
												<div className='absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white shadow-modern animate-pulse-glow'></div>
											</div>
											<div className='hidden sm:block text-left'>
												<p className='text-sm font-bold text-gray-800 group-hover:text-purple-600 transition-colors'>{authUser.name}</p>
												<p className='text-xs text-gray-500 font-medium'>
													{authUser.userType === 'landlord' ? '🏢 Landlord' : '🏠 Tenant'}
												</p>
											</div>
											<Settings size={18} className='text-gray-600 group-hover:text-purple-600 group-hover:rotate-90 transition-all duration-500' />
										</button>
										
										{dropdownOpen && (
											<div className='absolute right-0 mt-4 w-80 glass-ultra rounded-3xl shadow-modern-2xl py-4 z-20 border border-white/20 animate-slide-in backdrop-blur-xl'>
												{/* Profile Header */}
												<div className='px-6 py-4 border-b border-white/20'>
													<div className='flex items-center space-x-4'>
														<div className='relative'>
															<img
																src={authUser.image || "/avatar.png"}
																alt={authUser.name}
																className='w-14 h-14 rounded-2xl object-cover ring-2 ring-purple-500/30 shadow-modern'
															/>
															<div className='absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white shadow-modern'></div>
														</div>
														<div className='flex-1'>
															<p className='text-lg font-bold text-gray-800'>{authUser.name}</p>
															<p className='text-sm text-gray-600 mb-2'>{authUser.email}</p>
															{authUser.userType === 'landlord' && (
																<span className='inline-block px-3 py-1 text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold shadow-modern'>
																	✨ Landlord Pro
																</span>
															)}
														</div>
													</div>
												</div>
												
												{/* Landlord Section */}
												{authUser.userType === 'landlord' && (
													<>
														<div className='px-6 py-3'>
															<p className='text-xs font-bold text-gray-500 uppercase tracking-wide flex items-center'>
																<Building className='w-3 h-3 mr-2' />
																Property Management
															</p>
														</div>
														<Link
															to='/landlord/my-listings'
															className='flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-purple-50/80 hover:text-purple-700 transition-all duration-300 rounded-2xl mx-2 group'
															onClick={() => setDropdownOpen(false)}
														>
															<div className='w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300'>
																<List className='text-white' size={18} />
															</div>
															<div className='flex-1'>
																<div className='font-bold'>My Listings</div>
																<div className='text-xs text-gray-500'>Manage your properties</div>
															</div>
														</Link>
														<Link
															to='/landlord/create-listing'
															className='flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-purple-50/80 hover:text-purple-700 transition-all duration-300 rounded-2xl mx-2 group'
															onClick={() => setDropdownOpen(false)}
														>
															<div className='w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300'>
																<Plus className='text-white' size={18} />
															</div>
															<div className='flex-1'>
																<div className='font-bold'>Create Listing</div>
																<div className='text-xs text-gray-500'>Add new property</div>
															</div>
														</Link>
														<div className='border-t border-white/20 my-3'></div>
													</>
												)}
												
												{/* Account Settings */}
												<Link
													to='/profile'
													className='flex items-center px-6 py-4 text-sm text-gray-700 hover:bg-purple-50/80 hover:text-purple-700 transition-all duration-300 rounded-2xl mx-2 group'
													onClick={() => setDropdownOpen(false)}
												>
													<div className='w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300'>
														<User className='text-white' size={18} />
													</div>
													<div className='flex-1'>
														<div className='font-bold'>Account Settings</div>
														<div className='text-xs text-gray-500'>Manage your profile</div>
													</div>
												</Link>
												
												{/* Sign Out */}
												<div className='border-t border-white/20 mt-3 pt-3'>
													<button
														onClick={logout}
														className='w-full flex items-center px-6 py-4 text-sm text-red-600 hover:bg-red-50/80 transition-all duration-300 rounded-2xl mx-2 group'
													>
														<div className='w-10 h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300'>
															<LogOut className='text-white' size={18} />
														</div>
														<div className='text-left flex-1'>
															<div className='font-bold text-red-600'>Sign Out</div>
															<div className='text-xs text-gray-500'>Log out of your account</div>
														</div>
													</button>
												</div>
											</div>
										)}
									</div>
								</>
							) : (
								<>
									<Link
										to='/auth'
										className='glass-morphism hover:bg-white/60 px-6 py-3 rounded-2xl font-bold text-gray-700 hover:text-purple-600 transition-all duration-300 transform hover:scale-105'
									>
										Login
									</Link>
									<Link
										to='/auth'
										className='btn-primary px-6 py-3 font-bold'
									>
										Sign Up ✨
									</Link>
								</>
							)}
						</div>

						{/* Mobile Menu Button */}
						<div className='md:hidden'>
							<button
								onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
								className='glass-morphism hover:bg-white/60 p-3 rounded-2xl transition-all duration-300 transform hover:scale-105 focus:outline-none'
							>
								{mobileMenuOpen ? (
									<X className='w-6 h-6 text-gray-700' />
								) : (
									<Menu className='w-6 h-6 text-gray-700' />
								)}
							</button>
						</div>
					</div>
				</div>
			</header>

			{/* Mobile Menu Overlay */}
			{mobileMenuOpen && (
				<>
					<div 
						className='fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden'
						onClick={() => setMobileMenuOpen(false)}
					></div>
					<div className='fixed top-20 left-4 right-4 glass-ultra rounded-3xl shadow-modern-2xl z-50 md:hidden animate-slide-in border border-white/20 backdrop-blur-xl'>
						<div className='p-6'>
							{authUser ? (
								<>
									{/* Mobile Profile Header */}
									<div className='flex items-center space-x-4 mb-6 pb-6 border-b border-white/20'>
										<div className='relative'>
											<img
												src={authUser.image || "/avatar.png"}
												alt={authUser.name}
												className='w-12 h-12 rounded-2xl object-cover ring-2 ring-purple-500/30'
											/>
											<div className='absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white'></div>
										</div>
										<div>
											<p className='font-bold text-gray-800'>{authUser.name}</p>
											<p className='text-sm text-gray-600'>{authUser.userType === 'landlord' ? '🏢 Landlord' : '🏠 Tenant'}</p>
										</div>
									</div>

									{/* Mobile Navigation */}
									<div className='space-y-2 mb-6'>
										{navItems.map((item) => {
											const Icon = item.icon;
											const active = isActive(item.path);
											return (
												<Link
													key={item.path}
													to={item.path}
													className={`flex items-center space-x-4 px-4 py-4 rounded-2xl transition-all duration-300 ${
														active
															? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-modern'
															: 'text-gray-700 hover:bg-purple-50/80 hover:text-purple-700'
													}`}
													onClick={() => setMobileMenuOpen(false)}
												>
													<div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
														active 
															? 'bg-white/20' 
															: `bg-gradient-to-r ${item.gradient}`
													}`}>
														<Icon className={`${active ? 'text-white' : 'text-white'}`} size={20} />
													</div>
													<div className='flex-1'>
														<div className='font-bold'>{item.label}</div>
														<div className={`text-xs ${active ? 'text-white/80' : 'text-gray-500'}`}>{item.description}</div>
													</div>
												</Link>
											);
										})}
									</div>

									{/* Landlord Section - Mobile */}
									{authUser.userType === 'landlord' && (
										<>
											<div className='space-y-2 mb-6'>
												<p className='text-xs font-bold text-gray-500 uppercase tracking-wide px-4 mb-3'>
													Property Management
												</p>
												<Link
													to='/landlord/my-listings'
													className='flex items-center space-x-4 px-4 py-4 rounded-2xl text-gray-700 hover:bg-purple-50/80 hover:text-purple-700 transition-all duration-300'
													onClick={() => setMobileMenuOpen(false)}
												>
													<div className='w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center'>
														<List className='text-white' size={20} />
													</div>
													<div className='flex-1'>
														<div className='font-bold'>My Listings</div>
														<div className='text-xs text-gray-500'>Manage properties</div>
													</div>
												</Link>
												<Link
													to='/landlord/create-listing'
													className='flex items-center space-x-4 px-4 py-4 rounded-2xl text-gray-700 hover:bg-purple-50/80 hover:text-purple-700 transition-all duration-300'
													onClick={() => setMobileMenuOpen(false)}
												>
													<div className='w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center'>
														<Plus className='text-white' size={20} />
													</div>
													<div className='flex-1'>
														<div className='font-bold'>Create Listing</div>
														<div className='text-xs text-gray-500'>Add new property</div>
													</div>
												</Link>
											</div>
										</>
									)}

									{/* Account Actions - Mobile */}
									<div className='space-y-2 pt-6 border-t border-white/20'>
										<Link
											to='/profile'
											className='flex items-center space-x-4 px-4 py-4 rounded-2xl text-gray-700 hover:bg-purple-50/80 hover:text-purple-700 transition-all duration-300'
											onClick={() => setMobileMenuOpen(false)}
										>
											<div className='w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center'>
												<User className='text-white' size={20} />
											</div>
											<div className='flex-1'>
												<div className='font-bold'>Account Settings</div>
												<div className='text-xs text-gray-500'>Manage profile</div>
											</div>
										</Link>
										<button
											onClick={() => {
												logout();
												setMobileMenuOpen(false);
											}}
											className='w-full flex items-center space-x-4 px-4 py-4 rounded-2xl text-red-600 hover:bg-red-50/80 transition-all duration-300'
										>
											<div className='w-10 h-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center'>
												<LogOut className='text-white' size={20} />
											</div>
											<div className='text-left flex-1'>
												<div className='font-bold'>Sign Out</div>
												<div className='text-xs text-gray-500'>Log out of account</div>
											</div>
										</button>
									</div>
								</>
							) : (
								<>
									<div className='space-y-4'>
										<Link
											to='/auth'
											className='w-full glass-morphism hover:bg-white/60 px-6 py-4 rounded-2xl font-bold text-gray-700 hover:text-purple-600 transition-all duration-300 block text-center'
											onClick={() => setMobileMenuOpen(false)}
										>
											Login
										</Link>
										<Link
											to='/auth'
											className='w-full btn-primary px-6 py-4 font-bold block text-center'
											onClick={() => setMobileMenuOpen(false)}
										>
											Sign Up ✨
										</Link>
									</div>
								</>
							)}
						</div>
					</div>
				</>
			)}
		</>
	);
};
