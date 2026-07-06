import { useEffect, useState } from "react";
import RideItem from "./RideItem";
import { getRidesByUser } from "src/services/getRidesByUser";
import { PaginatedRequest } from "@interfaces/pagination/PaginatedRequest";

export default function RidesHistorial() {
	const [rides, setRides] = useState<any[]>([]);
	const [page, setPage] = useState<number>(0);
	const [size] = useState<number>(10);

	async function fetchRides(p: number = 0) {
		const req: PaginatedRequest = { page: p, size };
		try {
			const resp = await getRidesByUser(req);
			const items = resp.content.map((r) => ({
				originName: r.originName,
				destinationName: r.destinationName,
				price: r.price,
				departureDate: r.departureDate ? new Date(r.departureDate).toLocaleString() : "",
			}));

			setRides(items);
		} catch (err) {
			console.error("Error fetching rides:", err);
			setRides([]);
		}
	}

	useEffect(() => {
		fetchRides(page);
	}, [page]);

	return (
		<article className="home-section">
			<h1 className="title mb-3">Historial de viajes</h1>
			<section id="ridesHistorial">
				{rides.map((ride, index) => (
					<RideItem
						key={index}
						id={index.toString()}
						data={{
							originName: ride.originName,
							departureDate: ride.departureDate,
							destinationName: ride.destinationName,
							price: ride.price,
						}}
					/>
				))}
			</section>
		</article>
	);
}
