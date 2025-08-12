import { useState } from "react";

import LoginForm from "../components/LoginForm";
import SignUpForm from "../components/SignUpForm";

const AuthPage = () => {
	const [isLogin, setIsLogin] = useState(true);

	return (
		<div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 relative overflow-hidden'>
			{/* Background decorative elements */}
			<div className='absolute inset-0 overflow-hidden pointer-events-none'>
				<div className='absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 animate-float'></div>
				<div className='absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-20 animate-float' style={{animationDelay: '1s'}}></div>
				<div className='absolute top-1/3 left-1/4 w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full opacity-10 animate-float' style={{animationDelay: '2s'}}></div>
			</div>

			<div className='w-full max-w-md relative z-10'>
				<div className='text-center mb-8'>
					<div className='inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-4 shadow-lg animate-pulse-glow'>
						<span className='text-2xl font-bold text-white'>🏠</span>
					</div>
					<h1 className='text-4xl font-bold text-gradient mb-2'>
						Roommate Finder
					</h1>
					<p className='text-gray-600 text-lg'>
						{isLogin ? "Welcome back! Sign in to find your perfect roommate" : "Join thousands finding their ideal living space"}
					</p>
				</div>

				<div className='card-glass p-8 backdrop-blur-xl'>
					{isLogin ? <LoginForm /> : <SignUpForm />}

					<div className='mt-8 text-center'>
						<div className='relative'>
							<div className='absolute inset-0 flex items-center'>
								<div className='w-full border-t border-gray-200'></div>
							</div>
							<div className='relative flex justify-center text-sm'>
								<span className='px-4 bg-white/80 text-gray-500 rounded-full'>
									{isLogin ? "New to Roommate Finder?" : "Already have an account?"}
								</span>
							</div>
						</div>

						<button
							onClick={() => setIsLogin((prevIsLogin) => !prevIsLogin)}
							className='mt-6 w-full btn-glass text-gray-700 hover:text-purple-600 font-semibold transition-all duration-300 transform hover:scale-105'
						>
							{isLogin ? "Create a new account →" : "← Sign in to your account"}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
export default AuthPage;
