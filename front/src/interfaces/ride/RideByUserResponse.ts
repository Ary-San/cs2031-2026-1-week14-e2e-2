export interface RideByUserResponse {
	originName?: string;
	destinationName?: string;
	price?: number;
	departureDate?: string; // ISO string from backend (LocalDateTime)
}
