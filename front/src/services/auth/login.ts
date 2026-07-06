import { LoginRequest } from "@interfaces/auth/LoginRequest";
import Api from "@services/api";

export async function login(loginRequest: LoginRequest) {
	const api = await Api.getInstance();
	return api.post<LoginRequest, { token: string }>(loginRequest, { url: "/auth/login" });
}
