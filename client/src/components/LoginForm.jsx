import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Sparkles } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const LoginForm = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);

	const { login, loading } = useAuthStore();

	return (
		<form
			className='space-y-8'
			onSubmit={(e) => {
				e.preventDefault();
				login({ email, password });
			}}
		>
			{/* Email Field */}
			<div className='form-group'>
				<label htmlFor='email' className='form-label flex items-center text-gray-700'>
					<Mail className='w-5 h-5 mr-3 text-purple-500' />
					Email address
				</label>
				<div className='relative group'>
					<input
						id='email'
						name='email'
						type='email'
						autoComplete='email'
						required
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className='input-modern pl-14 bg-white/80 group-hover:bg-white/90 focus:bg-white transition-all duration-300'
						placeholder='Enter your email address'
					/>
					<Mail className='absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-300' />
					<div className='absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none'></div>
				</div>
			</div>

			{/* Password Field */}
			<div className='form-group'>
				<label htmlFor='password' className='form-label flex items-center text-gray-700'>
					<Lock className='w-5 h-5 mr-3 text-purple-500' />
					Password
				</label>
				<div className='relative group'>
					<input
						id='password'
						name='password'
						type={showPassword ? 'text' : 'password'}
						autoComplete='current-password'
						required
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className='input-modern pl-14 pr-14 bg-white/80 group-hover:bg-white/90 focus:bg-white transition-all duration-300'
						placeholder='Enter your password'
					/>
					<Lock className='absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-300' />
					<button
						type='button'
						onClick={() => setShowPassword(!showPassword)}
						className='absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-300 focus:outline-none p-1 rounded-lg hover:bg-gray-100'
					>
						{showPassword ? <EyeOff className='w-5 h-5' /> : <Eye className='w-5 h-5' />}
					</button>
					<div className='absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none'></div>
				</div>
			</div>

			{/* Forgot Password */}
			<div className='text-right'>
				<button
					type='button'
					className='text-sm text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-300 hover:underline'
				>
					Forgot your password?
				</button>
			</div>

			{/* Login Button */}
			<button
				type='submit'
				disabled={loading}
				className={`w-full btn-primary relative overflow-hidden group ${
					loading ? 'opacity-70 cursor-not-allowed' : ''
				}`}
			>
				{loading && (
					<div className='absolute inset-0 flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500'>
						<div className='animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent'></div>
					</div>
				)}
				<span className={`flex items-center justify-center space-x-2 transition-all duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}>
					<Sparkles className='w-5 h-5' />
					<span className='font-bold'>Sign in to your account</span>
				</span>
			</button>

			{/* Demo Account Info */}
			<div className='glass-morphism rounded-2xl p-6 border-2 border-purple-100/50 bg-gradient-to-r from-purple-50/80 to-pink-50/80'>
				<div className='flex items-start space-x-3'>
					<div className='w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0'>
						<span className='text-white text-sm font-bold'>🚀</span>
					</div>
					<div className='flex-1'>
						<p className='text-sm font-bold text-gray-800 mb-3'>Try Our Demo Landlord Account</p>
						<div className='space-y-2 text-xs text-gray-600'>
							<div className='flex items-center justify-between p-2 bg-white/60 rounded-lg'>
								<span className='font-semibold'>Email:</span>
								<span className='font-mono bg-gray-100 px-2 py-1 rounded text-gray-700'>landlord@test.com</span>
							</div>
							<div className='flex items-center justify-between p-2 bg-white/60 rounded-lg'>
								<span className='font-semibold'>Password:</span>
								<span className='font-mono bg-gray-100 px-2 py-1 rounded text-gray-700'>password123</span>
							</div>
						</div>
						<p className='text-xs text-gray-500 mt-3'>
							✨ Full access to landlord features and property management
						</p>
					</div>
				</div>
			</div>
		</form>
	);
};
export default LoginForm;
