import { ChangeEvent, FormEvent, useState } from "react";
import RegisterVehicle from "@components/RegisterVehicle";
import { useAuthContext } from "@contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface RegisterFormProps {
	// props kept minimal; existing callers shouldn't break
}

interface RegisterData {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	phone: string;
	isDriver: boolean;
}

export default function RegisterForm(props: RegisterFormProps) {
	const [formData, setFormData] = useState<RegisterData>({
		firstName: "",
		lastName: "",
		email: "",
		password: "",
		phone: "",
		isDriver: false,
	});

	const [errorMsg, setErrorMsg] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);
	const [showVehicleForm, setShowVehicleForm] = useState(false);
	const [pendingRegisterData, setPendingRegisterData] = useState<RegisterData | null>(null);

	const auth = useAuthContext();
	const navigate = useNavigate();

	function handleChange(e: ChangeEvent<HTMLInputElement>) {
		const { name, value, type } = e.target as HTMLInputElement;
		if (type === "radio") {
			// radios use value "true" or "false"
			const isDriverSelected = value === "true";
			setFormData(prev => ({ ...prev, isDriver: isDriverSelected }));
			// Nota: no mostrar el formulario de vehículo inmediatamente al seleccionar
			// la opción "Sí". El formulario debe mostrarse sólo tras registro exitoso
			// (se gestiona en handleSubmit). Por eso no se toca `showVehicleForm` aquí.
			return;
		}
		setFormData(prev => ({ ...prev, [name]: value }));
	}

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setErrorMsg(null);
		setSuccessMessage(null);

		if (!formData.firstName || !formData.email || !formData.password) {
			setErrorMsg("Completa los campos obligatorios: nombre, email y contraseña.");
			return;
		}

		try {
					// If user selected driver, first show vehicle form and defer the
					// actual register until vehicle data is provided. Otherwise send
					// register immediately.
					if (formData.isDriver) {
						setPendingRegisterData(formData);
						setShowVehicleForm(true);
						return;
					}

					// non-driver flow: send register immediately
					const payload = { ...formData };
					console.debug("Register payload:", payload);
					await auth.register(payload);
					navigate("/dashboard");
		} catch (err) {
			setErrorMsg("Error al registrar. Intenta nuevamente.");
			console.error(err);
		}
	}

			// callback when vehicle form completes: receive vehicle data and send
			// a single register request including vehicle info
			async function handleVehicleComplete(vehicleData: any) {
				if (!pendingRegisterData) {
					setErrorMsg("Estado inesperado: datos de registro no encontrados.");
					return;
				}

				// validate and coerce vehicle fields to match backend DTO
				const vehiclePayload = {
					brand: vehicleData.brand || null,
					model: vehicleData.model || null,
					licensePlate: vehicleData.licensePlate || null,
					fabricationYear:
						vehicleData.fabricationYear === "" || vehicleData.fabricationYear == null
							? null
							: Number(vehicleData.fabricationYear),
					capacity:
						vehicleData.capacity === "" || vehicleData.capacity == null
							? null
							: Number(vehicleData.capacity),
				};

				const payload = {
					...pendingRegisterData,
					isDriver: true,
					category: vehicleData.category ?? pendingRegisterData.isDriver ? pendingRegisterData.isDriver : undefined,
					vehicle: vehiclePayload,
				};

				// debug: log final payload to ensure it's correct
				console.debug("Register combined payload:", payload);

				try {
					await auth.register(payload);
					// clear pending state to avoid accidental re-use
					setPendingRegisterData(null);
					setShowVehicleForm(false);
					navigate("/dashboard");
				} catch (err) {
					setErrorMsg("Error al registrar con vehículo. Intenta nuevamente.");
					console.error(err);
				}
			}

	return (
		<section className="flex items-start gap-6 w-full flex-col md:flex-row">
			{/* Card de registro: sólo renderizar cuando NO se muestra el formulario de vehículo */}
			{!showVehicleForm && (
				<section className="login-section bg-secondary p-8 rounded-2xl max-w-md w-full bg-gray-200">
				<h1 className="text-3xl font-bold text-center mb-6">Registrarse a Uber</h1>
				<form onSubmit={handleSubmit}>
					{/* Nombre y Apellidos en la misma fila (responsive) */}
					<div className="mb-3 grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label htmlFor="firstName" className="block text-sm mb-1">Nombres</label>
							<input
								type="text"
								name="firstName"
								id="firstName"
								value={formData.firstName}
								onChange={handleChange}
								required
								className="w-full px-3 py-2 rounded-md border border-gray-400 bg-white"
							/>
						</div>
						<div>
							<label htmlFor="lastName" className="block text-sm mb-1">Apellidos</label>
							<input
								type="text"
								name="lastName"
								id="lastName"
								value={formData.lastName}
								onChange={handleChange}
								className="w-full px-3 py-2 rounded-md border border-gray-400 bg-white"
							/>
						</div>
					</div>
					<div className="mb-3">
						<label htmlFor="email" className="block text-sm mb-1">Email</label>
						<input
							type="email"
							name="email"
							id="email"
							value={formData.email}
							onChange={handleChange}
							className="w-full px-3 py-2 rounded-md border border-gray-400 bg-white"
						/>
					</div>
					<div className="mb-3">
						<label htmlFor="password" className="block text-sm mb-1">Contraseña</label>
						<input
							type="password"
							name="password"
							id="password"
							value={formData.password}
							onChange={handleChange}
							className="w-full px-3 py-2 rounded-md border border-gray-400 bg-white"
						/>
					</div>
					{/* Celular y Conductor en la misma fila (responsive) */}
					<div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
						<div>
							<label htmlFor="phone" className="block text-sm mb-1">Celular</label>
							<input
								type="text"
								name="phone"
								id="phone"
								value={formData.phone}
								onChange={handleChange}
								className="w-full px-3 py-2 rounded-md border border-gray-400 bg-white"
							/>
						</div>
						<div>
							<label className="block text-sm mb-2">¿Eres Conductor?</label>
							<div className="flex items-center gap-4">
								<label className="inline-flex items-center">
									<input
										type="radio"
										name="isDriver"
										id="driver"
										value="true"
										checked={formData.isDriver === true}
										onChange={handleChange}
										className="mr-2"
									/>
									Sí
								</label>
								<label className="inline-flex items-center">
									<input
										type="radio"
										name="isDriver"
										id="passenger"
										value="false"
										checked={formData.isDriver === false}
										onChange={handleChange}
										className="mr-2"
									/>
									No
								</label>
							</div>
						</div>
					</div>
					{!showVehicleForm && (
						<button
							id="registerSubmit"
							className="w-full bg-purple-700 text-white font-bold py-3 px-4 rounded-full"
							type="submit"
						>
							Registrarse
						</button>
					)}
				</form>

				{/* Divider con "o" visual */}
				<div className="flex items-center text-gray-600 my-4">
					<hr className="flex-1" />
					<span className="px-3">o</span>
					<hr className="flex-1" />
				</div>

				{/* Botón visual de Google (solo visual) */}
				{!showVehicleForm && (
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
				)}

				{errorMsg && <div style={{ color: "red" }} className="mt-4">{errorMsg}</div>}
				{successMessage && <div style={{ color: "blue" }} className="mt-4">{successMessage}</div>}
				</section>
			)}

			{/* Formulario de vehículo: aparecerá a la derecha (en md+) si corresponde */}
			{showVehicleForm && (
				<section className="w-full md:w-1/2 md:max-w-md">
					<RegisterVehicle onComplete={handleVehicleComplete} />
				</section>
			)}
		</section>
	);
}
