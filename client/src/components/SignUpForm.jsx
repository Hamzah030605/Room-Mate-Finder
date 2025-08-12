import { useState } from "react";
import { 
	User, 
	Mail, 
	Lock, 
	Eye, 
	EyeOff, 
	Calendar, 
	UserCheck, 
	Building, 
	Phone,
	Users,
	Heart,
	Sparkles
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const SignUpForm = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [gender, setGender] = useState("");
	const [age, setAge] = useState("");
	const [genderPreference, setGenderPreference] = useState("");
	const [userType, setUserType] = useState("tenant");
	const [companyName, setCompanyName] = useState("");
	const [phoneNumber, setPhoneNumber] = useState("");

	const { signup, loading } = useAuthStore();

	return (
		<form
			className='space-y-8'
			onSubmit={(e) => {
				e.preventDefault();
				const signupData = { 
					name, 
					email, 
					password, 
					gender, 
					age, 
					genderPreference, 
					userType 
				};
				
				if (userType === 'landlord') {
					signupData.companyName = companyName;
					signupData.phoneNumber = phoneNumber;
				}
				
				signup(signupData);
			}}
		>
			{/* NAME */}
			<div className='form-group'>
				<label htmlFor='name' className='form-label flex items-center text-gray-700'>
					<User className='w-5 h-5 mr-3 text-purple-500' />
					Full Name
				</label>
				<div className='relative group'>
					<input
						id='name'
						name='name'
						type='text'
						required
						value={name}
						onChange={(e) => setName(e.target.value)}
						className='input-modern pl-14 bg-white/80 group-hover:bg-white/90 focus:bg-white transition-all duration-300'
						placeholder='Enter your full name'
					/>
					<User className='absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-300' />
					<div className='absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none'></div>
				</div>
			</div>

			{/* EMAIL */}
			<div className='form-group'>
				<label htmlFor='email' className='form-label flex items-center text-gray-700'>
					<Mail className='w-5 h-5 mr-3 text-purple-500' />
					Email Address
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

			{/* PASSWORD */}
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
						autoComplete='new-password'
						required
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className='input-modern pl-14 pr-14 bg-white/80 group-hover:bg-white/90 focus:bg-white transition-all duration-300'
						placeholder='Create a strong password'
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

			{/* Password Strength Indicator */}
			{password && (
				<div className='glass-morphism rounded-xl p-4 bg-gradient-to-r from-blue-50/80 to-purple-50/80 border-2 border-blue-100/50'>
					<div className='flex items-center space-x-3'>
						<div className='w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0'>
							<span className='text-white text-xs'>✓</span>
						</div>
						<div className='flex-1'>
							<p className='text-sm font-semibold text-gray-700 mb-2'>Password Strength</p>
							<div className='flex space-x-2'>
								<div className={`h-2 w-8 rounded-full transition-colors duration-300 ${password.length >= 6 ? 'bg-green-400' : 'bg-gray-200'}`}></div>
								<div className={`h-2 w-8 rounded-full transition-colors duration-300 ${password.length >= 8 ? 'bg-green-400' : 'bg-gray-200'}`}></div>
								<div className={`h-2 w-8 rounded-full transition-colors duration-300 ${/[A-Z]/.test(password) ? 'bg-green-400' : 'bg-gray-200'}`}></div>
								<div className={`h-2 w-8 rounded-full transition-colors duration-300 ${/[0-9]/.test(password) ? 'bg-green-400' : 'bg-gray-200'}`}></div>
							</div>
						</div>
					</div>
				</div>
			)}

			{/* USER TYPE */}
			<div className='form-group'>
				<label className='form-label flex items-center text-gray-700'>
					<UserCheck className='w-5 h-5 mr-3 text-purple-500' />
					Account Type
				</label>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-4'>
					<div 
						className={`glass-morphism cursor-pointer rounded-2xl border-2 p-6 transition-all duration-300 transform hover:scale-105 ${
							userType === "tenant" 
								? 'border-purple-400 bg-gradient-to-br from-purple-50/90 to-pink-50/90 ring-2 ring-purple-200/50 shadow-lg shadow-purple-200/30' 
								: 'border-gray-200/60 hover:border-purple-300 hover:bg-gradient-to-br hover:from-purple-50/50 hover:to-pink-50/50'
						}`}
						onClick={() => setUserType("tenant")}
					>
						<div className='flex items-center space-x-4'>
							<div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
								userType === "tenant" ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
							}`}>
								{userType === "tenant" && <div className='w-2 h-2 rounded-full bg-white'></div>}
							</div>
							<div className='flex-1'>
								<div className='flex items-center space-x-2 mb-1'>
									<span className='text-2xl'>🏠</span>
									<p className='font-bold text-gray-900'>Tenant</p>
								</div>
								<p className='text-sm text-gray-600'>Looking for a room or roommate</p>
							</div>
						</div>
					</div>
					
					<div 
						className={`glass-morphism cursor-pointer rounded-2xl border-2 p-6 transition-all duration-300 transform hover:scale-105 ${
							userType === "landlord" 
								? 'border-purple-400 bg-gradient-to-br from-purple-50/90 to-pink-50/90 ring-2 ring-purple-200/50 shadow-lg shadow-purple-200/30' 
								: 'border-gray-200/60 hover:border-purple-300 hover:bg-gradient-to-br hover:from-purple-50/50 hover:to-pink-50/50'
						}`}
						onClick={() => setUserType("landlord")}
					>
						<div className='flex items-center space-x-4'>
							<div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
								userType === "landlord" ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
							}`}>
								{userType === "landlord" && <div className='w-2 h-2 rounded-full bg-white'></div>}
							</div>
							<div className='flex-1'>
								<div className='flex items-center space-x-2 mb-1'>
									<span className='text-2xl'>🏢</span>
									<p className='font-bold text-gray-900'>Landlord</p>
								</div>
								<p className='text-sm text-gray-600'>Renting out properties</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* LANDLORD-SPECIFIC FIELDS */}
			{userType === 'landlord' && (
				<div className='space-y-6 animate-slide-down'>
					<div className='form-group'>
						<label htmlFor='companyName' className='form-label flex items-center text-gray-700'>
							<Building className='w-5 h-5 mr-3 text-purple-500' />
							Company Name <span className='text-gray-400 ml-2 text-sm'>(Optional)</span>
						</label>
						<div className='relative group'>
							<input
								id='companyName'
								name='companyName'
								type='text'
								value={companyName}
								onChange={(e) => setCompanyName(e.target.value)}
								className='input-modern pl-14 bg-white/80 group-hover:bg-white/90 focus:bg-white transition-all duration-300'
								placeholder='Your company or business name'
							/>
							<Building className='absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-300' />
							<div className='absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none'></div>
						</div>
					</div>
					
					<div className='form-group'>
						<label htmlFor='phoneNumber' className='form-label flex items-center text-gray-700'>
							<Phone className='w-5 h-5 mr-3 text-purple-500' />
							Phone Number
						</label>
						<div className='relative group'>
							<input
								id='phoneNumber'
								name='phoneNumber'
								type='tel'
								required
								value={phoneNumber}
								onChange={(e) => setPhoneNumber(e.target.value)}
								className='input-modern pl-14 bg-white/80 group-hover:bg-white/90 focus:bg-white transition-all duration-300'
								placeholder='+44 7xxx xxx xxx'
							/>
							<Phone className='absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-300' />
							<div className='absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none'></div>
						</div>
					</div>
				</div>
			)}

			{/* AGE */}
			<div className='form-group'>
				<label htmlFor='age' className='form-label flex items-center text-gray-700'>
					<Calendar className='w-5 h-5 mr-3 text-purple-500' />
					Age
				</label>
				<div className='relative group'>
					<input
						id='age'
						name='age'
						type='number'
						required
						value={age}
						onChange={(e) => setAge(e.target.value)}
						min='18'
						max='120'
						className='input-modern pl-14 bg-white/80 group-hover:bg-white/90 focus:bg-white transition-all duration-300'
						placeholder='Your age'
					/>
					<Calendar className='absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-300' />
					<div className='absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none'></div>
				</div>
			</div>

			{/* GENDER - Only for tenants */}
			{userType === 'tenant' && (
				<div className='form-group animate-slide-down'>
					<label className='form-label flex items-center text-gray-700'>
						<User className='w-5 h-5 mr-3 text-purple-500' />
						Your Gender
					</label>
					<div className='grid grid-cols-2 gap-4 mt-4'>
						{['male', 'female'].map((genderOption) => (
							<div 
								key={genderOption}
								className={`glass-morphism cursor-pointer rounded-2xl border-2 p-4 transition-all duration-300 transform hover:scale-105 ${
									gender === genderOption 
										? 'border-purple-400 bg-gradient-to-br from-purple-50/90 to-pink-50/90 ring-2 ring-purple-200/50 shadow-lg shadow-purple-200/30' 
										: 'border-gray-200/60 hover:border-purple-300 hover:bg-gradient-to-br hover:from-purple-50/50 hover:to-pink-50/50'
								}`}
								onClick={() => setGender(genderOption)}
							>
								<div className='flex items-center space-x-3'>
									<div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors duration-300 ${
										gender === genderOption ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
									}`}>
										{gender === genderOption && <div className='w-2 h-2 bg-white rounded-sm'></div>}
									</div>
									<div className='flex items-center space-x-2'>
										<span className='text-lg'>{genderOption === 'male' ? '👨' : '👩'}</span>
										<span className='text-sm font-semibold capitalize text-gray-700'>{genderOption}</span>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			)}

			{/* GENDER PREFERENCE - Only for tenants */}
			{userType === 'tenant' && (
				<div className='form-group animate-slide-down'>
					<label className='form-label flex items-center text-gray-700'>
						<Heart className='w-5 h-5 mr-3 text-purple-500' />
						Preferred Roommate Gender
					</label>
					<div className='grid grid-cols-1 gap-3 mt-4'>
						{[
							{ value: 'male', label: 'Male', emoji: '👨' },
							{ value: 'female', label: 'Female', emoji: '👩' },
							{ value: 'both', label: 'No preference', emoji: '🤝' }
						].map((option) => (
							<div 
								key={option.value}
								className={`glass-morphism cursor-pointer rounded-2xl border-2 p-4 transition-all duration-300 transform hover:scale-[1.02] ${
									genderPreference === option.value 
										? 'border-purple-400 bg-gradient-to-br from-purple-50/90 to-pink-50/90 ring-2 ring-purple-200/50 shadow-lg shadow-purple-200/30' 
										: 'border-gray-200/60 hover:border-purple-300 hover:bg-gradient-to-br hover:from-purple-50/50 hover:to-pink-50/50'
								}`}
								onClick={() => setGenderPreference(option.value)}
							>
								<div className='flex items-center space-x-4'>
									<div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
										genderPreference === option.value ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
									}`}>
										{genderPreference === option.value && <div className='w-2 h-2 rounded-full bg-white'></div>}
									</div>
									<span className='text-xl'>{option.emoji}</span>
									<span className='text-sm font-semibold text-gray-700'>{option.label}</span>
								</div>
							</div>
						))}
					</div>
				</div>
			)}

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
					<span className='font-bold'>Create Account</span>
				</span>
			</button>

			{/* Terms Notice */}
			<div className='text-center'>
				<p className='text-sm text-gray-600'>
					By creating an account, you agree to our{' '}
					<button className='text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-300 hover:underline'>
						Terms of Service
					</button>{' '}
					and{' '}
					<button className='text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-300 hover:underline'>
						Privacy Policy
					</button>
				</p>
			</div>
		</form>
	);
};
export default SignUpForm;
