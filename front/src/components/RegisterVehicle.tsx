import { ChangeEvent, FormEvent, useState } from "react";

interface RegisterVehicleProps {
	onComplete?: (vehicleData: VehicleData) => void;
}

interface VehicleData {
	category: "X" | "XL" | "BLACK";
	brand: string;
	model: string;
	licensePlate: string;
	fabricationYear: number | string;
	capacity: number | string;
}

export default function RegisterVehicle(props: RegisterVehicleProps) {
	const [vehicleData, setVehicleData] = useState<VehicleData>({
		category: "XL",
		brand: "",
		model: "",
		licensePlate: "",
		fabricationYear: "",
		capacity: "",
	});

	const [errorMsg, setErrorMsg] = useState<string | null>(null);
	const [successMsg, setSuccessMsg] = useState<string | null>(null);

	function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
		const { name, value, type } = e.target as HTMLInputElement;
		if (type === "number") {
			setVehicleData(prev => ({ ...prev, [name]: value === "" ? "" : Number(value) }));
			return;
		}
		setVehicleData(prev => ({ ...prev, [name]: value }));
	}

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setErrorMsg(null);
		setSuccessMsg(null);

		// Validación simple
		if (!vehicleData.brand || !vehicleData.model || !vehicleData.licensePlate) {
			setErrorMsg("Completa los campos obligatorios: marca, modelo y placa.");
			return;
		}

		try {
				// Llamar callback pasando los datos del vehículo al padre para que
				// complete el registro en una única petición junto con los datos de usuario.
				if (props.onComplete) props.onComplete(vehicleData);
				setSuccessMsg("Vehículo completado. Enviando registro...");
		} catch (err) {
			setErrorMsg("Error al registrar el vehículo. Intenta nuevamente.");
			console.error(err);
		}
	}

	return (
		<section className="login-section bg-secondary p-8 space-y-4 rounded-2xl w-full bg-gray-200">
			<h1 className="text-2xl font-bold text-center mb-4">Registra tu vehículo</h1>
			<form onSubmit={handleSubmit}>
				<div className="mb-4">
					<label htmlFor="category" className="block text-sm mb-1">Categoría</label>
					<select
						name="category"
						id="category"
						value={vehicleData.category}
						onChange={handleChange}
						className="w-full px-3 py-3 rounded-md border border-gray-400 bg-white"
						required
					>
						<option value="X">X</option>
						<option value="XL">XL</option>
						<option value="BLACK">BLACK</option>
					</select>
				</div>

				<div className="mb-4">
					<label htmlFor="brand" className="block text-sm mb-1">Marca</label>
					<input
						type="text"
						name="brand"
						id="brand"
						value={vehicleData.brand}
						onChange={handleChange}
						required
						className="w-full px-3 py-3 rounded-md border border-gray-400 bg-white"
					/>
				</div>

				<div className="mb-4">
					<label htmlFor="model" className="block text-sm mb-1">Modelo</label>
					<input
						type="text"
						name="model"
						id="model"
						value={vehicleData.model}
						onChange={handleChange}
						required
						className="w-full px-3 py-3 rounded-md border border-gray-400 bg-white"
					/>
				</div>

				<div className="mb-4">
					<label htmlFor="licensePlate" className="block text-sm mb-1">Placa</label>
					<input
						type="text"
						name="licensePlate"
						id="licensePlate"
						value={vehicleData.licensePlate}
						onChange={handleChange}
						required
						className="w-full px-3 py-3 rounded-md border border-gray-400 bg-white"
					/>
				</div>

				<div className="mb-4 grid grid-cols-2 gap-6">
					<div>
						<label htmlFor="fabricationYear" className="block text-sm mb-1">Año de fabricación</label>
						<input
							type="number"
							name="fabricationYear"
							id="fabricationYear"
							value={vehicleData.fabricationYear as number | string}
							onChange={handleChange}
							className="w-full px-3 py-3 rounded-md border border-gray-400 bg-white"
						/>
					</div>
					<div>
						<label htmlFor="capacity" className="block text-sm mb-1">Capacidad</label>
						<input
							type="number"
							name="capacity"
							id="capacity"
							value={vehicleData.capacity as number | string}
							onChange={handleChange}
							className="w-full px-3 py-3 rounded-md border border-gray-400 bg-white"
						/>
					</div>
				</div>

				<button
					id="registerVehicleSubmit"
					className="w-full bg-purple-700 text-white font-bold py-4 px-4 rounded-full mt-6"
					type="submit"
				>
					Registrar vehículo
				</button>
			</form>

			{errorMsg && <div className="mt-3 text-red-600">{errorMsg}</div>}
			{successMsg && <div className="mt-3 text-green-600">{successMsg}</div>}
		</section>
	);
}
