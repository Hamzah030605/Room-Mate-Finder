import { useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { Header } from "../components/Header";
import { useMatchStore } from "../store/useMatchStore";
import { useSearchStore } from "../store/useSearchStore";
import { Frown, Edit, MapPin, Calendar, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";

import SwipeArea from "../components/SwipeArea";
import SwipeFeedback from "../components/SwipeFeedback";
import { useAuthStore } from "../store/useAuthStore";

const BrowsePage = () => {
	const { isLoadingUserProfiles, getUserProfiles, userProfiles, subscribeToNewMatches, unsubscribeFromNewMatches } =
		useMatchStore();
	const { getFormattedCriteria } = useSearchStore();
	const { authUser } = useAuthStore();

	const searchCriteria = getFormattedCriteria();

	useEffect(() => {
		getUserProfiles();
	}, [getUserProfiles]);

	useEffect(() => {
		authUser && subscribeToNewMatches();

		return () => {
			unsubscribeFromNewMatches();
		};
	}, [subscribeToNewMatches, unsubscribeFromNewMatches, authUser]);

	return (
		<div
			className='flex flex-col lg:flex-row min-h-screen bg-gradient-to-br from-amber-50 to-orange-50
		 overflow-hidden
		'
		>
			<Sidebar />
			<div className='flex-grow flex flex-col overflow-hidden'>
				<Header />
				
				{/* Search Criteria Bar */}
				{(searchCriteria.location || searchCriteria.destination || searchCriteria.moveInDate || searchCriteria.budget) && (
					<div className='bg-white border-b border-gray-200 px-4 py-3 shadow-sm'>
						<div className='flex flex-wrap items-center justify-between gap-4'>
							<div className='flex flex-wrap items-center gap-4 text-sm'>
								{searchCriteria.destination && (
									<div className='flex items-center text-gray-600'>
										<MapPin className='w-4 h-4 mr-1 text-amber-600' />
										<span>{searchCriteria.destination}</span>
									</div>
								)}
								{searchCriteria.formattedDate && (
									<div className='flex items-center text-gray-600'>
										<Calendar className='w-4 h-4 mr-1 text-amber-600' />
										<span>{searchCriteria.formattedDate}</span>
									</div>
								)}
								{searchCriteria.formattedBudget && (
									<div className='flex items-center text-gray-600'>
										<DollarSign className='w-4 h-4 mr-1 text-amber-600' />
										<span>{searchCriteria.formattedBudget}</span>
									</div>
								)}
							</div>
							<Link
								to='/'
								className='flex items-center text-amber-600 hover:text-amber-800 text-sm font-medium'
							>
								<Edit className='w-4 h-4 mr-1' />
								Edit Search
							</Link>
						</div>
					</div>
				)}

				<main className='flex-grow flex flex-col gap-10 justify-center items-center p-4 relative overflow-hidden'>
					{userProfiles.length > 0 && !isLoadingUserProfiles && (
						<>
							<SwipeArea />
							<SwipeFeedback />
						</>
					)}

					{userProfiles.length === 0 && !isLoadingUserProfiles && <NoMoreProfiles />}

					{isLoadingUserProfiles && <LoadingUI />}
				</main>
			</div>
		</div>
	);
};
export default BrowsePage;

const NoMoreProfiles = () => (
	<div className='flex flex-col items-center justify-center h-full text-center p-8'>
		<Frown className='text-amber-400 mb-6' size={80} />
		<h2 className='text-3xl font-bold text-gray-800 mb-4'>No more potential roommates!</h2>
		<p className='text-xl text-gray-600 mb-6'>You&apos;ve seen all available roommate profiles. Check back later for new listings!</p>
	</div>
);

const LoadingUI = () => {
	return (
		<div className='relative w-full max-w-sm h-[28rem]'>
			<div className='card bg-white w-96 h-[28rem] rounded-lg overflow-hidden border border-gray-200 shadow-sm'>
				<div className='px-4 pt-4 h-3/4'>
					<div className='w-full h-full bg-gray-200 rounded-lg' />
				</div>
				<div className='card-body bg-gradient-to-b from-white to-amber-50 p-4'>
					<div className='space-y-2'>
						<div className='h-6 bg-gray-200 rounded w-3/4' />
						<div className='h-4 bg-gray-200 rounded w-1/2' />
					</div>
				</div>
			</div>
		</div>
	);
};
