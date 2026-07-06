import Profile from "@components/Profile";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "@services/api";
import { useAuthContext } from "@contexts/AuthContext";
import { getRoleBasedOnToken } from "src/utils/getRoleBasedOnToken";
import { getDriver } from "src/services/driver/getDriver";
import { getPassenger } from "src/services/passenger/getPassenger";
import { deleteDriver } from "src/services/driver/deleteDriver";
import { deletePassenger } from "src/services/passenger/deletePassenger";
export default function EditProfilePage() {
	const navigate = useNavigate();
	const auth = useAuthContext();

	const [formData, setFormData] = useState({
		id: "",
		firstName: "",
		lastName: "",
		email: "",
		phoneNumber: "",
	});
	const [isLoading, setIsLoading] = useState(false);

	function handleChange(e: ChangeEvent<HTMLInputElement>) {
		const { name, value } = e.target;
		setFormData(prev => ({ ...prev, [name]: value }));
	}

	useEffect(() => {
		let mounted = true;
		(async () => {
			setIsLoading(true);
			try {
				const api = await Api.getInstance();
				const response = await api.get<null, any>({ url: "/passenger/me" });
				if (mounted && response && response.data) {
					const data = response.data;
					setFormData({
						id: data.id ?? "",
						firstName: data.firstName ?? "",
						lastName: data.lastName ?? "",
						email: data.email ?? "",
						phoneNumber: data.phoneNumber ?? "",
					});
				}
			} catch (err) {
				// ignore - leave defaults
				console.warn("Could not fetch passenger info", err);
			} finally {
				setIsLoading(false);
			}
		})();

		return () => {
			mounted = false;
		};
	}, []);

	async function fetchDeleteUser() {
		try {
			const role = (() => {
				try {
					return getRoleBasedOnToken();
				} catch (err) {
					console.warn("Could not determine role from token", err);
					return null;
				}
			})();

			if (role === "ROLE_DRIVER") {
				const driver = await getDriver();
				if (!driver || !driver.id) throw new Error("Driver id not found");
				await deleteDriver(Number(driver.id));
			} else if (role === "ROLE_PASSENGER") {
				const passenger = await getPassenger();
				if (!passenger || !passenger.id) throw new Error("Passenger id not found");
				await deletePassenger(Number(passenger.id));
			} else {
				// fallback: try to delete as passenger
				const passenger = await getPassenger();
				if (passenger && passenger.id) {
					await deletePassenger(Number(passenger.id));
				} else {
					throw new Error("No valid user to delete");
				}
			}

			// clear session and redirect to auth login
			try {
				auth.logout();
			} catch (err) {
				// fallback: remove token directly
				localStorage.removeItem("token");
			}

			navigate("/auth/login");
		} catch (error) {
			console.error("Error deleting user:", error);
			// show minimal feedback (could be improved with UI)
			alert("No se pudo eliminar la cuenta: " + (error as any).message);
		}
	}

	async function fetchUpdateUser() {
		setIsLoading(true);
		try {
			const api = await Api.getInstance();
			// Do not send email (not updatable). Backend expects fields other than email.
			const payload = {
				id: formData.id,
				firstName: formData.firstName,
				lastName: formData.lastName,
				phoneNumber: formData.phoneNumber,
			};
			await api.patch<typeof payload, any>(payload, { url: "/passenger/me" });
		} catch (error) {
			console.error("Error updating passenger:", error);
			throw error;
		} finally {
			setIsLoading(false);
		}
	}

	function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		(async () => {
			try {
				await fetchUpdateUser();
				navigate("/dashboard");
			} catch (err) {
				// error already logged in fetchUpdateUser
			}
		})();
	}

	return (
		<main className="p-8 w-full">
			<div className="w-full flex flex-col md:flex-row gap-8 items-start">
				{/* Left: Edit card */}
				<div className="flex-1">
					<article className="w-full bg-gray-200 rounded-2xl p-8 shadow-sm">
						<h1 className="text-2xl font-bold mb-6">Editar Perfil</h1>
						<form onSubmit={handleSubmit} className="flex flex-col">
							{/* id kept but not editable - hidden input so backend receives it */}
							<input type="hidden" name="id" value={formData.id} />
							<label className="text-sm mb-1 text-gray-700" htmlFor="firstName">
								Nombres
							</label>
							<input
								id="firstName"
								name="firstName"
								type="text"
								value={formData.firstName}
								onChange={handleChange}
								className="w-full border border-gray-400 rounded-md p-3 mb-4 bg-white"
								required
							/>
							<label className="text-sm mb-1 text-gray-700" htmlFor="lastName">
								Apellidos
							</label>
							<input
								id="lastName"
								name="lastName"
								type="text"
								value={formData.lastName}
								onChange={handleChange}
								className="w-full border border-gray-400 rounded-md p-3 mb-4 bg-white"
							/>
							<label className="text-sm mb-1 text-gray-700" htmlFor="phoneNumber">
								Celular
							</label>
							<input
								id="phoneNumber"
								name="phoneNumber"
								type="tel"
								value={formData.phoneNumber}
								onChange={handleChange}
								className="w-full border border-gray-400 rounded-md p-3 mb-4 bg-white"
							/>
							{/* optional email field - readOnly (not updatable) */}
							<label className="text-sm mb-1 text-gray-700" htmlFor="email">
								Correo
							</label>
							<input
								id="email"
								name="email"
								type="email"
								value={formData.email}
								readOnly
								className="w-full border border-gray-400 rounded-md p-3 mb-6 bg-gray-100 text-gray-700 cursor-not-allowed"
							/>
							<div className="flex justify-center">
								<button
									id="updateSubmit"
									type="submit"
									className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-8 rounded-full shadow-md"
									disabled={isLoading}
								>
									{isLoading ? "Guardando..." : "Actualizar"}
								</button>
							</div>
						</form>
					</article>
				</div>

				{/* Right: Preview + delete */}
				<div className="w-full md:w-96">
					<div className="mb-4">
						<Profile />
					</div>
					<div className="flex justify-center md:justify-end">
						<button
							id="deleteUser"
							onClick={fetchDeleteUser}
							className="bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-full inline-flex items-center gap-3"
						>
							<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
								<path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H3a1 1 0 100 2h14a1 1 0 100-2h-2V3a1 1 0 00-1-1H6zm2 6a1 1 0 00-2 0v6a1 1 0 102 0V8zm4-1a1 1 0 10-2 0v7a1 1 0 102 0V7z" clipRule="evenodd" />
							</svg>
							Eliminar cuenta
						</button>
					</div>
				</div>
			</div>
		</main>
	);
}
