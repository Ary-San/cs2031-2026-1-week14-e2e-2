import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "src/App";
import LoginPage from "@pages/LoginPage";
import RegisterPage from "@pages/RegisterPage";
import NotFoundPage from "@pages/NotFoundPage";
import DashboardPage from "@pages/DashboardPage";
import EditProfilePage from "@pages/EditProfilePage";
import EditVehiclePage from "@pages/EditVehiclePage";
import { ProtectedRoute } from "./ProtectedRoute";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			// redirect root to auth login
			{ index: true, element: <Navigate to="/auth/login" replace /> },
			{
				path: "auth",
				children: [
					{ path: "login", element: <LoginPage /> },
					{ path: "register", element: <RegisterPage /> },
				],
			},
			{
				path: "/dashboard",
				element: <ProtectedRoute />,
				children: [
					{ index: true, element: <DashboardPage /> },
					{ path: "edit-profile", element: <EditProfilePage /> },
					{ path: "edit-vehicle", element: <EditVehiclePage /> },
				],
			},
			{ path: "*", element: <NotFoundPage /> },
		],
	},
	// Top-level catch-all to ensure unknown absolute paths render NotFoundPage
	{ path: "*", element: <NotFoundPage /> },
]);
