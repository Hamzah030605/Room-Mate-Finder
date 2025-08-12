import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Heart, MessageCircle, X, Check, Clock, MapPin } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useMatchStore } from '../store/useMatchStore';

const LikesPage = () => {
	const { authUser } = useAuthStore();
	const { getMyMatches, matches, loading } = useMatchStore();
	const [activeTab, setActiveTab] = useState('received');

	useEffect(() => {
		if (authUser) {
			getMyMatches();
		}
	}, [getMyMatches, authUser]);

	// Mock data for demonstration - replace with real data from your backend
	const receivedLikes = [
		{
			id: 1,
			name: 'Sarah Johnson',
			age: 24,
			image: '/public/female/1.jpg',
			location: 'Downtown Manhattan',
			budget: '$1200',
			moveIn: 'Feb 15',
			interests: ['Yoga', 'Cooking', 'Movies'],
			status: 'pending'
		},
		{
			id: 2,
			name: 'Emily Chen',
			age: 26,
			image: '/public/female/2.jpg',
			location: 'Brooklyn Heights',
			budget: '$1000',
			moveIn: 'Mar 1',
			interests: ['Reading', 'Hiking', 'Coffee'],
			status: 'pending'
		},
		{
			id: 3,
			name: 'Jessica Wilson',
			age: 23,
			image: '/public/female/3.jpg',
			location: 'Upper East Side',
			budget: '$1400',
			moveIn: 'Feb 20',
			interests: ['Art', 'Music', 'Travel'],
			status: 'pending'
		}
	];

	const sentLikes = [
		{
			id: 4,
			name: 'Mike Rodriguez',
			age: 28,
			image: '/public/male/1.jpg',
			location: 'Chelsea',
			budget: '$1300',
			moveIn: 'Mar 5',
			interests: ['Gym', 'Cooking', 'Tech'],
			status: 'waiting'
		},
		{
			id: 5,
			name: 'David Kim',
			age: 25,
			image: '/public/male/2.jpg',
			location: 'Williamsburg',
			budget: '$1100',
			moveIn: 'Feb 28',
			interests: ['Music', 'Gaming', 'Photography'],
			status: 'waiting'
		}
	];

	const mutualLikes = matches || [
		{
			id: 6,
			name: 'Alex Thompson',
			age: 27,
			image: '/public/male/3.jpg',
			location: 'SoHo',
			budget: '$1250',
			moveIn: 'Mar 10',
			interests: ['Fitness', 'Cooking', 'Movies'],
			status: 'matched'
		}
	];

	const handleLikeAction = (userId, action) => {
		console.log(`${action} user ${userId}`);
		// Implement like/reject logic here
	};

	const renderLikeCard = (person, showActions = false, actionType = '') => (
		<div key={person.id} className='bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300'>
			<div className='relative'>
				<img
					src={person.image}
					alt={person.name}
					className='w-full h-64 object-cover'
				/>
				<div className='absolute top-4 right-4'>
					{person.status === 'matched' && (
						<div className='bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center'>
							<Heart className='w-4 h-4 mr-1 fill-current' />
							Matched
						</div>
					)}
					{person.status === 'waiting' && (
						<div className='bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center'>
							<Clock className='w-4 h-4 mr-1' />
							Pending
						</div>
					)}
				</div>
			</div>
			
			<div className='p-6'>
				<div className='flex justify-between items-start mb-3'>
					<div>
						<h3 className='text-xl font-bold text-gray-800'>{person.name}, {person.age}</h3>
						<div className='flex items-center text-gray-600 mt-1'>
							<MapPin className='w-4 h-4 mr-1' />
							<span className='text-sm'>{person.location}</span>
						</div>
					</div>
				</div>

				<div className='grid grid-cols-2 gap-4 mb-4'>
					<div>
						<span className='text-sm text-gray-500'>Budget</span>
						<div className='font-semibold text-amber-600'>{person.budget}/month</div>
					</div>
					<div>
						<span className='text-sm text-gray-500'>Move-in</span>
						<div className='font-semibold text-gray-800'>{person.moveIn}</div>
					</div>
				</div>

				<div className='mb-4'>
					<span className='text-sm text-gray-500 mb-2 block'>Interests</span>
					<div className='flex flex-wrap gap-2'>
						{person.interests.map((interest, index) => (
							<span
								key={index}
								className='bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm'
							>
								{interest}
							</span>
						))}
					</div>
				</div>

				{showActions && (
					<div className='flex gap-3 mt-4'>
						<button
							onClick={() => handleLikeAction(person.id, 'reject')}
							className='flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center'
						>
							<X className='w-5 h-5 mr-2' />
							Pass
						</button>
						<button
							onClick={() => handleLikeAction(person.id, 'like')}
							className='flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center'
						>
							<Heart className='w-5 h-5 mr-2' />
							Like Back
						</button>
					</div>
				)}

				{person.status === 'matched' && (
					<button className='w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center mt-4'>
						<MessageCircle className='w-5 h-5 mr-2' />
						Start Chat
					</button>
				)}
			</div>
		</div>
	);

	return (
		<div className='min-h-screen bg-gradient-to-br from-amber-50 to-orange-50'>
			<Header />
			
			<div className='container mx-auto px-4 py-8'>
				{/* Header */}
				<div className='text-center mb-8'>
					<h1 className='text-4xl font-bold text-gray-800 mb-4'>
						Your <span className='text-amber-600'>Likes</span>
					</h1>
					<p className='text-xl text-gray-600'>
						Manage your connections and see who's interested in being your roommate
					</p>
				</div>

				{/* Tabs */}
				<div className='flex justify-center mb-8'>
					<div className='bg-white rounded-2xl p-2 shadow-lg'>
						<button
							onClick={() => setActiveTab('received')}
							className={`px-6 py-3 rounded-xl font-semibold transition-all ${
								activeTab === 'received'
									? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
									: 'text-gray-600 hover:text-gray-800'
							}`}
						>
							Likes Received ({receivedLikes.length})
						</button>
						<button
							onClick={() => setActiveTab('sent')}
							className={`px-6 py-3 rounded-xl font-semibold transition-all ${
								activeTab === 'sent'
									? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
									: 'text-gray-600 hover:text-gray-800'
							}`}
						>
							Likes Sent ({sentLikes.length})
						</button>
						<button
							onClick={() => setActiveTab('matches')}
							className={`px-6 py-3 rounded-xl font-semibold transition-all ${
								activeTab === 'matches'
									? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
									: 'text-gray-600 hover:text-gray-800'
							}`}
						>
							Matches ({mutualLikes.length})
						</button>
					</div>
				</div>

				{/* Content */}
				<div className='max-w-6xl mx-auto'>
					{activeTab === 'received' && (
						<div>
							<h2 className='text-2xl font-bold text-gray-800 mb-6'>People who liked you</h2>
							{receivedLikes.length > 0 ? (
								<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
									{receivedLikes.map(person => renderLikeCard(person, true, 'received'))}
								</div>
							) : (
								<div className='text-center py-12'>
									<Heart className='w-16 h-16 text-gray-300 mx-auto mb-4' />
									<p className='text-gray-500 text-lg'>No likes received yet</p>
									<p className='text-gray-400'>Keep improving your profile to get more likes!</p>
								</div>
							)}
						</div>
					)}

					{activeTab === 'sent' && (
						<div>
							<h2 className='text-2xl font-bold text-gray-800 mb-6'>Your likes</h2>
							{sentLikes.length > 0 ? (
								<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
									{sentLikes.map(person => renderLikeCard(person, false, 'sent'))}
								</div>
							) : (
								<div className='text-center py-12'>
									<Heart className='w-16 h-16 text-gray-300 mx-auto mb-4' />
									<p className='text-gray-500 text-lg'>You haven't liked anyone yet</p>
									<p className='text-gray-400'>Start browsing to find potential roommates!</p>
								</div>
							)}
						</div>
					)}

					{activeTab === 'matches' && (
						<div>
							<h2 className='text-2xl font-bold text-gray-800 mb-6'>Your matches</h2>
							{mutualLikes.length > 0 ? (
								<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
									{mutualLikes.map(person => renderLikeCard(person, false, 'matches'))}
								</div>
							) : (
								<div className='text-center py-12'>
									<Heart className='w-16 h-16 text-gray-300 mx-auto mb-4' />
									<p className='text-gray-500 text-lg'>No matches yet</p>
									<p className='text-gray-400'>Keep swiping to find your perfect roommate!</p>
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default LikesPage;
