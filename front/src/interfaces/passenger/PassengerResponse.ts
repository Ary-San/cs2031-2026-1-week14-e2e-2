export interface PassengerResponse {
	id?: number;
	firstName?: string;
	lastName?: string;
	email?: string;
	phoneNumber?: string;
	trips?: number;
	avgRating?: number;

	// optional alternate fields used across the frontend
	name?: string;
	phone?: string;
	number?: string;
	tripsCount?: number;
	rides?: number;
	numberOfTrips?: number;
	rating?: number;
}
