import { PaginatedRequest } from "@interfaces/pagination/PaginatedRequest";
import Api from "@services/api";
import { PaginatedResponse } from "@interfaces/pagination/PaginatedResponse";
import { RideByUserResponse } from "@interfaces/ride/RideByUserResponse";

export async function getRidesByUser(
	paginatedRequest: PaginatedRequest,
): Promise<PaginatedResponse<RideByUserResponse>> {
	const api = await Api.getInstance();

	const params: Record<string, any> = {};
	if (typeof paginatedRequest.page !== "undefined") params.page = paginatedRequest.page;
	if (typeof paginatedRequest.size !== "undefined") params.size = paginatedRequest.size;

	const response = await api.get<void, PaginatedResponse<RideByUserResponse>>({
		url: "/ride/user",
		params,
	});

	return response.data;
}
