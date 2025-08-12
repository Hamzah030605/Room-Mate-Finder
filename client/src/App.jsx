import { Navigate, Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import ProfilePage from "./pages/ProfilePage";
import ChatPage from "./pages/ChatPage";
import BrowsePage from "./pages/BrowsePage";
import LikesPage from "./pages/LikesPage";
import CreateListingPage from "./pages/CreateListingPage";
import LandlordListingsPage from "./pages/LandlordListingsPage";
import { useAuthStore } from "./store/useAuthStore";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";

function App() {
	const { checkAuth, authUser, checkingAuth } = useAuthStore();

	useEffect(() => {
		checkAuth();
	}, [checkAuth]);

	if (checkingAuth) return (
		<div className="min-h-screen bg-gradient-to-br from-purple-25 via-pink-25 to-blue-25 flex items-center justify-center relative overflow-hidden">
			{/* Enhanced Background */}
			<div className='absolute inset-0 overflow-hidden pointer-events-none'>
				<div className='absolute -top-60 -right-60 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float'></div>
				<div className='absolute -bottom-60 -left-60 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-float' style={{animationDelay: '2s'}}></div>
				<div className='absolute top-1/3 left-1/3 w-80 h-80 bg-gradient-to-br from-pink-400/10 to-purple-400/10 rounded-full blur-3xl animate-float' style={{animationDelay: '4s'}}></div>
			</div>

			<div className="text-center relative z-10">
				{/* Logo Container */}
				<div className="relative mb-12">
					<div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-glow animate-pulse-glow mb-6">
						<span className="text-4xl animate-bounce-gentle">🏠</span>
					</div>
					
					{/* Animated Rings */}
					<div className="absolute inset-0 flex items-center justify-center">
						<div className="w-32 h-32 border-4 border-purple-200 rounded-full animate-spin opacity-20"></div>
					</div>
					<div className="absolute inset-0 flex items-center justify-center">
						<div className="w-40 h-40 border-4 border-pink-200 rounded-full animate-spin opacity-10" style={{animationDirection: 'reverse', animationDuration: '3s'}}></div>
					</div>
				</div>

				{/* Loading Text */}
				<h2 className="text-4xl font-black text-gradient-rainbow mb-4">Roommate Finder</h2>
				<p className="text-xl text-gray-600 animate-pulse mb-8 max-w-md mx-auto leading-relaxed">
					Setting up your perfect housing experience...
				</p>

				{/* Loading Progress */}
				<div className="w-64 mx-auto mb-8">
					<div className="glass-morphism rounded-full h-3 overflow-hidden">
						<div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-gradient" style={{width: '70%'}}></div>
					</div>
				</div>

				{/* Loading Steps */}
				<div className="space-y-3 text-sm text-gray-500">
					<div className="flex items-center justify-center space-x-2 animate-fade-in">
						<div className="w-2 h-2 bg-green-400 rounded-full"></div>
						<span>Connecting to secure servers</span>
					</div>
					<div className="flex items-center justify-center space-x-2 animate-fade-in" style={{animationDelay: '0.5s'}}>
						<div className="w-2 h-2 bg-green-400 rounded-full"></div>
						<span>Loading property database</span>
					</div>
					<div className="flex items-center justify-center space-x-2 animate-fade-in" style={{animationDelay: '1s'}}>
						<div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
						<span>Preparing your dashboard</span>
					</div>
				</div>
			</div>
		</div>
	);

	return (
		<div className='min-h-screen bg-gradient-to-br from-purple-25 via-pink-25 to-blue-25 relative overflow-hidden'>
			{/* Global Background Effects */}
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.08),transparent)] pointer-events-none"></div>
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(245,87,108,0.05),transparent)] pointer-events-none"></div>
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(79,172,254,0.05),transparent)] pointer-events-none"></div>
			
			<Routes>
				<Route path='/' element={authUser ? <HomePage /> : <Navigate to={"/auth"} />} />
				<Route path='/browse' element={authUser ? <BrowsePage /> : <Navigate to={"/auth"} />} />
				<Route path='/likes' element={authUser ? <LikesPage /> : <Navigate to={"/auth"} />} />
				<Route path='/auth' element={!authUser ? <AuthPage /> : <Navigate to={"/"} />} />
				<Route path='/profile' element={authUser ? <ProfilePage /> : <Navigate to={"/auth"} />} />
				<Route path='/chat/:id' element={authUser ? <ChatPage /> : <Navigate to={"/auth"} />} />
				<Route path='/chat' element={authUser ? <ChatPage /> : <Navigate to={"/auth"} />} />
				<Route 
					path='/landlord/create-listing' 
					element={authUser ? <CreateListingPage /> : <Navigate to={"/auth"} />} 
				/>
				<Route 
					path='/landlord/my-listings' 
					element={authUser ? <LandlordListingsPage /> : <Navigate to={"/auth"} />} 
				/>
			</Routes>

			<Toaster 
				position="top-right"
				toastOptions={{
					duration: 5000,
					style: {
						background: 'rgba(255, 255, 255, 0.95)',
						backdropFilter: 'blur(20px)',
						border: '1px solid rgba(255, 255, 255, 0.2)',
						borderRadius: '20px',
						boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)',
						color: '#374151',
						fontSize: '14px',
						fontWeight: '600',
						padding: '16px 20px',
					},
					success: {
						iconTheme: {
							primary: '#10B981',
							secondary: '#FFFFFF',
						},
						style: {
							border: '1px solid rgba(16, 185, 129, 0.2)',
						}
					},
					error: {
						iconTheme: {
							primary: '#EF4444',
							secondary: '#FFFFFF',
						},
						style: {
							border: '1px solid rgba(239, 68, 68, 0.2)',
						}
					},
					loading: {
						iconTheme: {
							primary: '#8B5CF6',
							secondary: '#FFFFFF',
						},
						style: {
							border: '1px solid rgba(139, 92, 246, 0.2)',
						}
					},
				}}
			/>
		</div>
	);
}

export default App;
