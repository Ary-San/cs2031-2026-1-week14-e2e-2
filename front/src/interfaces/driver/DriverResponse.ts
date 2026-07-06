export interface DriverResponse {
	id?: number;
	firstName?: string;
	lastName?: string;
	email?: string;
	phoneNumber?: string;
	category?: any;
	trips?: number;
	avgRating?: number;
	vehicle?: any;

	// optional alternate fields used across the frontend
	name?: string;
	phone?: string;
	number?: string;
	tripsCount?: number;
	rides?: number;
	numberOfTrips?: number;
	rating?: number;
	score?: number;
	ratingAverage?: number;
}
