import { RegisterRequest } from "@interfaces/auth/RegisterRequest";
import Api from "@services/api";

export async function register(registerRequest: RegisterRequest) {
	const api = await Api.getInstance();
	return api.post<RegisterRequest, { token: string }>(registerRequest, { url: "/auth/register" });
}
