import { AiFillDollarCircle } from "react-icons/ai";
import { FaLocationDot, FaMapLocationDot } from "react-icons/fa6";
import { TbClockHour4Filled } from "react-icons/tb";

interface RideItemProps {
	id: string;
	data: {
		originName: string;
		departureDate: string;
		destinationName: string;
		price: number | string;
	};
}

export default function RideItem(props: RideItemProps) {
	const { id, data } = props;

	return (
		<section id={id} className="mb-4">
			<div className="flex items-center">
				<FaLocationDot />
				<b className="ml-2">Origen:</b>
				<p id="origin" className="ml-2">
					{data.originName}
				</p>
			</div>

			<div className="flex items-center">
				<TbClockHour4Filled />
				<b className="ml-2">Fecha Salida:</b>
				<p id="departure" className="ml-2">
					{data.departureDate}
				</p>
			</div>

			<div className="flex items-center">
				<FaMapLocationDot />
				<b className="ml-2">Destino:</b>
				<p id="destination" className="ml-2">
					{data.destinationName}
				</p>
			</div>

			<div className="flex items-center">
				<AiFillDollarCircle />
				<b className="ml-2">Precio:</b>
				<p id="price" className="ml-2">
					{data.price}
				</p>
			</div>
		</section>
	);
}
