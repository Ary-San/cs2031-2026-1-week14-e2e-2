import Api from "@services/api";

export async function deletePassenger(id: number) {
	const api = await Api.getInstance();
	return api.delete({ url: `/passenger/${id}` });
}
