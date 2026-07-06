import Api from "@services/api";
import { VehicleResponse } from "@interfaces/vehicle/VehicleResponse";

export async function updateDriverCar(id: number, vehicle: VehicleResponse) {
	const api = await Api.getInstance();
	const response = await api.patch<VehicleResponse, string>(vehicle, {
		url: `/driver/${id}/car`,
	});
	return response.data;
}
