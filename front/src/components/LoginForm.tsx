import { LoginRequest } from "@interfaces/auth/LoginRequest";
import { ChangeEvent, FormEvent, useState } from "react";
import { useAuthContext } from "@contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
	const auth = useAuthContext();
	const navigate = useNavigate();

	const [formData, setFormData] = useState<LoginRequest>({ email: "", password: "" });
	const [errorMsg, setErrorMsg] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);

	function handleChange(e: ChangeEvent<HTMLInputElement>) {
		const { name, value } = e.target;
		setFormData(prev => ({ ...prev, [name]: value }));
	}

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setErrorMsg(null);
		setSuccessMessage(null);

		// Comportamiento visual: mostramos un mensaje de éxito si ambos campos tienen valor.
		if (!formData.email || !formData.password) {
			setErrorMsg("Por favor completa email y contraseña.");
			return;
		}

		// Simulación de envío / UX visual
		try {
			// Use auth context to login (will fallback to fake token if service missing)
			await auth.login(formData);
			setSuccessMessage("Inicio de sesión correcto");
			navigate("/dashboard");
		} catch (err) {
			setErrorMsg("Error al iniciar sesión. Intenta nuevamente.");
		}
	}

	return (
		<section className="login-section bg-secondary p-8 rounded-2xl max-w-md mx-auto bg-gray-200">
			<h1 className="title text-3xl font-bold text-center mb-6">Ingresar a Uber</h1>
			<form onSubmit={handleSubmit}>
				<div className="mb-4">
					<label htmlFor="email" className="block text-sm mb-2">Email</label>
					<input
						type="email"
						name="email"
						id="email"
						value={formData.email || ""}
						onChange={handleChange}
						className="w-full px-4 py-3 rounded-md border border-gray-400 bg-white"
					/>
				</div>
				<div className="mb-6">
					<label htmlFor="password" className="block text-sm mb-2">Contraseña</label>
					<input
						type="password"
						name="password"
						id="password"
						value={formData.password || ""}
						onChange={handleChange}
						className="w-full px-4 py-3 rounded-md border border-gray-400 bg-white"
					/>
				</div>
				<button id="loginSubmit" className="w-full bg-purple-700 text-white py-3 rounded-full mb-6" type="submit">
					Iniciar Sesión
				</button>
			</form>

			{/* Divider con "o" visual */}
			<div className="flex items-center text-gray-600 my-4">
				<hr className="flex-1" />
				<span className="px-3">o</span>
				<hr className="flex-1" />
			</div>

			{/* Botón visual de Google (solo visual) */}
			<button className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 py-3 rounded-md shadow-sm">
				<span style={{ width: 24, height: 24 }}>
					<svg viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
						<path d="M533.5 278.4c0-18-1.6-35.3-4.6-52.1H272v98.7h146.9c-6.3 34-25.2 62.9-53.9 82.1v68h87.1c50.9-46.9 80.4-116 80.4-196.7z" fill="#4285f4"/>
						<path d="M272 544.3c73.7 0 135.6-24.4 180.8-66.3l-87.1-68c-24.2 16.2-55.2 25.8-93.7 25.8-71.9 0-132.9-48.5-154.7-113.8H27.4v71.4C72 487 163 544.3 272 544.3z" fill="#34a853"/>
						<path d="M117.3 323.9c-10.8-32.4-10.8-67.6 0-100L27.4 152.5C-6.1 211.6-6.1 327.7 27.4 386.8l89.9-62.9z" fill="#fbbc04"/>
						<path d="M272 107.7c39.9 0 75.7 13.7 104 40.6l78-78C400.8 24.4 338.9 0 272 0 163 0 72 57.3 27.4 151.4l89.9 70.6C139.1 156.2 200.1 107.7 272 107.7z" fill="#ea4335"/>
					</svg>
				</span>
				<span>Ingresar con Google</span>
			</button>

			{errorMsg && <div style={{ color: "red" }} className="mt-4">{errorMsg}</div>}
			{successMessage && <div style={{ color: "blue" }} className="mt-4">{successMessage}</div>}
		</section>
	);
}
