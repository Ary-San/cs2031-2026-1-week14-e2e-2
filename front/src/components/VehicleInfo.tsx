import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTaxi } from "react-icons/fa";
import { getDriver } from "src/services/driver/getDriver";

export default function VehicleInfo() {
	const navigate = useNavigate();
	const [profileInfo, setProfileInfo] = useState<{ vehicle?: any } | null>(null);

	async function fetchVehicleInfo() {
		try {
			const driver = await getDriver();
			setProfileInfo({ vehicle: driver.vehicle ?? null });
			// for debugging, log the driver payload
			console.debug("VehicleInfo - fetched driver:", driver);
		} catch (err) {
			console.warn("Could not fetch driver vehicle info:", err);
			setProfileInfo({ vehicle: null });
		}
	}

	useEffect(() => {
		fetchVehicleInfo();
	}, []);

	return (
		<article>
			<h1 className="">Vehículo</h1>
			<section className="">
				<div className="">
					<FaTaxi className="text-4xl" />
				</div>
				{profileInfo && profileInfo.vehicle ? (
					<>
						<ul className="">
							<li id="vehicleModel">
								{profileInfo.vehicle.brand} {profileInfo.vehicle.model}
							</li>
							<li id="driverCategory">
								<b>Categoría: </b>
								{profileInfo.vehicle.category}
							</li>
							<li id="licenseNumber">
								<b>Placa: </b>
								{profileInfo.vehicle.licensePlate}
							</li>
							<li id="yearOfFabrication">
								<b>Año de fabricación: </b>
								{profileInfo.vehicle.fabricationYear}
							</li>
							<li id="capacityNumber">
								<b>Capacidad: </b>
								{profileInfo.vehicle.capacity}
							</li>
						</ul>
						<div className="flex justify-center mt-6">
							<button
								className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-6 rounded-full inline-flex items-center gap-2"
								onClick={() => navigate("/dashboard/edit-vehicle")}
							>
								<FaTaxi />
								<span>Editar</span>
							</button>
						</div>
					</>
				) : (
					<p>No hay información de vehículo disponible.</p>
				)}
			</section>
		</article>
	);
}
