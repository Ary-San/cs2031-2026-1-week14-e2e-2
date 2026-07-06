import { useLocation, useNavigate } from "react-router-dom";

export default function NotFoundPage() {
	const location = useLocation();
	const navigate = useNavigate();

	return (
		<div className="p-6 text-center">
			<h1 id="notFound" className="text-2xl font-semibold mb-4">
				404 - Page Not Found
			</h1>
			<p id="currentRoute" className="mb-4">
				Ruta actual: <span>{location.pathname}</span>
			</p>
			<button
				id="historyBack"
				onClick={() => navigate("/auth/login")}
			>
				Ir a login
			</button>
		</div>
	);
}