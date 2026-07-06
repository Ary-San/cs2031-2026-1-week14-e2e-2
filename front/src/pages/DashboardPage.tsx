import Profile from "@components/Profile";
import RidesHistorial from "@components/RidesHistorial";
import VehicleInfo from "@components/VehicleInfo";
import { getRoleBasedOnToken } from "src/utils/getRoleBasedOnToken";
import EditProfilePage from "./EditProfilePage";
import EditVehiclePage from "./EditVehiclePage";

export default function DashboardPage() {
	return (
		<main className="p-10 grid grid-cols-2 gap-10">
			<div className="home-section">
				<Profile />
			</div>

			{getRoleBasedOnToken() === "ROLE_DRIVER" ? (
				<div className="home-section">
					<VehicleInfo />
				</div>
			) : (
				<RidesHistorial />
			)}
		</main>
	);
}
