import { Link, useLocation } from "react-router-dom";

interface ButtonProps {
	message?: React.ReactNode;
	to?: string;
	onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
	className?: string;
}

export default function Button(props: ButtonProps) {
	const location = useLocation();

	const isActive = props.to ? location.pathname === props.to : false;

	const baseClasses = "px-6 py-2 rounded-full text-sm font-medium transition-colors";
	const activeClasses = "bg-purple-600 text-white shadow";
	const inactiveClasses = "bg-gray-200 text-gray-700";

	const classes = `${baseClasses} ${isActive ? activeClasses : inactiveClasses} ${props.className ?? ""}`;

	function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
		props.onClick?.(e);
	}

	if (props.to) {
		return (
			<Link to={props.to} className={classes} onClick={() => { /* noop to satisfy Link */ }}>
				{props.message}
			</Link>
		);
	}

	return (
		<button className={classes} onClick={handleClick}>
			{props.message}
		</button>
	);
}
