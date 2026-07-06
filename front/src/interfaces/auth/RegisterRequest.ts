export interface RegisterRequest {
	firstName: string;
	lastName?: string;
	email: string;
	password: string;
	phone?: string;
	isDriver?: boolean;
	category?: string | null;
	vehicle?: any;
}
