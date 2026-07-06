import { useStorageState } from "@hooks/useStorageState";
import { LoginRequest } from "@interfaces/auth/LoginRequest";
import { RegisterRequest } from "@interfaces/auth/RegisterRequest";
import Api from "@services/api";
import { login } from "@services/auth/login";
import { register } from "@services/auth/register";
import { createContext, ReactNode, useContext } from "react";

interface AuthContextType {
	register: (SignupRequest: RegisterRequest) => Promise<void>;
	login: (loginRequest: LoginRequest) => Promise<void>;
	logout: () => void;
	session?: string | null;
	isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function loginHandler(
	loginRequest: LoginRequest,
	setSession: (value: string) => void,
) {
	try {
		const response = await login(loginRequest);
		if (response && (response as any).data && (response as any).data.token) {
			setSession((response as any).data.token);
		} else {
			// No token returned from service — propagate an error so callers can handle it
			throw new Error("No token returned from login service");
		}
	} catch (err) {
		// Propagate the error to the caller (LoginForm will catch and show an error)
		// Also log any response body from the server to make debugging easier.
		// Axios errors may include `response.data` with details.
		// eslint-disable-next-line no-console
		console.error("Login service error", (err as any)?.response?.data ?? err);
		throw err;
	}
}

async function signupHandler(
	signupRequest: RegisterRequest,
	setSession: (value: string) => void,
) {
	try {
		const response = await register(signupRequest);
		if (response && (response as any).data && (response as any).data.token) {
			setSession((response as any).data.token);
		} else {
			throw new Error("No token returned from register service");
		}
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error("Register service error", (err as any)?.response?.data ?? err);
		throw err;
	}
}

export function AuthProvider(props: { children: ReactNode }) {
	const [[isLoading, session], setSession] = useStorageState("token");

	if (session)
		Api.getInstance().then((api) => {
			api.authorization = session;
		});

	return (
		<AuthContext.Provider
			value={{
				register: (signupRequest) => signupHandler(signupRequest, setSession),
				login: (loginRequest) => loginHandler(loginRequest, setSession),
				logout: () => {
					setSession(null);
				},
				session,
				isLoading,
			}}
		>
			{props.children}
		</AuthContext.Provider>
	);
}

export function useAuthContext() {
	const context = useContext(AuthContext);
	if (context === undefined)
		throw new Error("useAuthContext must be used within a AuthProvider");
	return context;
}
