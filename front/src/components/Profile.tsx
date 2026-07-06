import { DriverResponse } from "@interfaces/driver/DriverResponse";
import { PassengerResponse } from "@interfaces/passenger/PassengerResponse";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaPencilAlt } from "react-icons/fa";
import { getRoleBasedOnToken } from "src/utils/getRoleBasedOnToken";
import { getDriver } from "src/services/driver/getDriver";
import { getPassenger } from "src/services/passenger/getPassenger";

interface ProfileProps {}

export default function Profile(props: ProfileProps) {
	const navigate = useNavigate();
	const [profileInfo, setProfileInfo] = useState<
		DriverResponse | PassengerResponse
	>();

	useEffect(() => {
		fetchProfileInfo();
	}, []);

	async function fetchProfileInfo() {
		if (getRoleBasedOnToken() === "ROLE_DRIVER") {
			try {
				const data = await getDriver();
				setProfileInfo(data as any);
			} catch (err) {
				console.error("Error fetching driver:", err);
			}

		} else if (getRoleBasedOnToken() === "ROLE_PASSENGER") {
			try {
				const data = await getPassenger();
				setProfileInfo(data as any);
			} catch (err) {
				console.error("Error fetching passenger:", err);
			}
		} else {
			console.error("Error: No role found");
		}
	}

	return (
		<article className="bg-gray-200 rounded-2xl p-8 shadow-sm">
			<h1 className="text-3xl font-bold mb-6">
				{getRoleBasedOnToken() === "ROLE_DRIVER" ? "Conductor" : "Pasajero"}
			</h1>

			<section className="flex items-start">
				<div className="w-40 h-40 bg-black rounded-lg flex items-center justify-center">
					<FaUserCircle className="text-white text-6xl" />
				</div>

				<ul className="ml-8 list-disc list-inside text-lg space-y-3 flex-1">
					<li id="profileNames">
						{(profileInfo as any)?.name ||
							((profileInfo as any)?.firstName || "") +
								((profileInfo as any)?.lastName ? " " + (profileInfo as any)?.lastName : "")}
					</li>
					<li id="profileEmail">{(profileInfo as any)?.email}</li>
					<li id="profilePhone">{(profileInfo as any)?.phoneNumber || (profileInfo as any)?.phone || (profileInfo as any)?.number}</li>

					{getRoleBasedOnToken() === "ROLE_DRIVER" && (
						<li>
							<b>Puntuación:</b> {(profileInfo as any)?.avgRating || (profileInfo as any)?.rating || (profileInfo as any)?.score || (profileInfo as any)?.ratingAverage || "-"}
						</li>
					)}

					<li id="profileTrips">
						<b>N° viajes:</b> {(profileInfo as any)?.trips || (profileInfo as any)?.tripsCount || (profileInfo as any)?.rides || (profileInfo as any)?.numberOfTrips || 0}
					</li>
				</ul>
			</section>

			<div className="flex justify-center mt-8">
				<button
					className="bg-purple-600 hover:bg-purple-700 text-white py-3 px-8 rounded-full inline-flex items-center gap-3"
					onClick={() => navigate("/dashboard/edit-profile")}
				>
					<FaPencilAlt />
					<span className="font-medium">Editar</span>
				</button>
			</div>
		</article>
	);
}
