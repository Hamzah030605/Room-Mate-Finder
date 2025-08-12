import { create } from "zustand";

export const useSearchStore = create((set, get) => ({
	// Search criteria
	searchCriteria: {
		location: "",
		destination: "",
		moveInDate: "",
		budget: "",
	},

	// Update search criteria
	updateSearchCriteria: (criteria) => {
		set({ searchCriteria: criteria });
	},

	// Clear search criteria
	clearSearchCriteria: () => {
		set({
			searchCriteria: {
				location: "",
				destination: "",
				moveInDate: "",
				budget: "",
			},
		});
	},

	// Get formatted search criteria for display
	getFormattedCriteria: () => {
		const { searchCriteria } = get();
		return {
			...searchCriteria,
			formattedBudget: searchCriteria.budget ? `$${searchCriteria.budget}/month` : "",
			formattedDate: searchCriteria.moveInDate
				? new Date(searchCriteria.moveInDate).toLocaleDateString()
				: "",
		};
	},
}));
