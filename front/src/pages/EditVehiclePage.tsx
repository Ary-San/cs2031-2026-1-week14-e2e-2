import VehicleInfo from "@components/VehicleInfo";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDriver } from "src/services/driver/getDriver";
import { updateDriverCar } from "src/services/driver/updateDriverCar";

export default function EditVehiclePage() {
	const navigate = useNavigate();
	const [isLoading, setIsLoading] = useState(false);
	const [formData, setFormData] = useState({
		driverId: "",
		brand: "",
		model: "",
		licensePlate: "",
		fabricationYear: "",
		capacity: "",
	});

	function handleChange(e: ChangeEvent<HTMLInputElement>) {
		const { name, value } = e.target;
		setFormData((p) => ({ ...p, [name]: value }));
	}

	useEffect(() => {
		let mounted = true;
		(async () => {
			try {
				const driver = await getDriver();
				if (!mounted) return;
				setFormData({
					driverId: driver.id ? String(driver.id) : "",
					brand: driver.vehicle?.brand ?? "",
					model: driver.vehicle?.model ?? "",
					licensePlate: driver.vehicle?.licensePlate ?? "",
					fabricationYear: driver.vehicle?.fabricationYear ? String(driver.vehicle.fabricationYear) : "",
					capacity: driver.vehicle?.capacity ? String(driver.vehicle.capacity) : "",
				});
			} catch (err) {
				console.warn("Could not load driver/vehicle", err);
			}
		})();

		return () => {
			mounted = false;
		};
	}, []);

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (!formData.driverId) return;
		setIsLoading(true);
		try {
			const payload = {
				brand: formData.brand,
				model: formData.model,
				licensePlate: formData.licensePlate,
				fabricationYear: formData.fabricationYear ? Number(formData.fabricationYear) : undefined,
				capacity: formData.capacity ? Number(formData.capacity) : undefined,
			};
			await updateDriverCar(Number(formData.driverId), payload);
			navigate("/dashboard");
		} catch (err) {
			console.error("Error updating vehicle", err);
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<main className="p-8 flex flex-col items-center gap-8">
			<article className="w-full max-w-xl bg-gray-200 rounded-2xl p-8 shadow-sm">
				<h1 className="text-2xl font-bold mb-6">Editar Vehículo</h1>
				<form onSubmit={handleSubmit} className="flex flex-col">
					<input type="hidden" name="driverId" value={formData.driverId} />

					<label className="text-sm mb-1 text-gray-700" htmlFor="brand">
						Marca
					</label>
					<input
						id="brand"
						name="brand"
						type="text"
						value={formData.brand}
						onChange={handleChange}
						className="w-full border border-gray-400 rounded-md p-3 mb-4 bg-white"
						required
					/>

					<label className="text-sm mb-1 text-gray-700" htmlFor="model">
						Modelo
					</label>
					<input
						id="model"
						name="model"
						type="text"
						value={formData.model}
						onChange={handleChange}
						className="w-full border border-gray-400 rounded-md p-3 mb-4 bg-white"
					/>

					<label className="text-sm mb-1 text-gray-700" htmlFor="licensePlate">
						Placa
					</label>
					<input
						id="licensePlate"
						name="licensePlate"
						type="text"
						value={formData.licensePlate}
						onChange={handleChange}
						className="w-full border border-gray-400 rounded-md p-3 mb-4 bg-white"
					/>

					<label className="text-sm mb-1 text-gray-700" htmlFor="fabricationYear">
						Año de fabricación
					</label>
					<input
						id="fabricationYear"
						name="fabricationYear"
						type="number"
						value={formData.fabricationYear}
						onChange={handleChange}
						className="w-full border border-gray-400 rounded-md p-3 mb-4 bg-white"
					/>

					<label className="text-sm mb-1 text-gray-700" htmlFor="capacity">
						Capacidad
					</label>
					<input
						id="capacity"
						name="capacity"
						type="number"
						value={formData.capacity}
						onChange={handleChange}
						className="w-full border border-gray-400 rounded-md p-3 mb-6 bg-white"
					/>

					<div className="flex justify-center">
						<button
							id="vehicleSubmit"
							type="submit"
							className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-8 rounded-full shadow-md"
						>
							{isLoading ? "Guardando..." : "Actualizar"}
						</button>
					</div>
				</form>
			</article>

			<VehicleInfo />
		</main>
	);
}
