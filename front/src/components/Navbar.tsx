export default function Navbar() {
	function logout() {
		try {
			localStorage.removeItem("token");
			window.location.reload();
		} catch (e) {
			console.error("Failed to logout:", e);
			window.location.href = "/";
		}
	}

	const isLogged = typeof window !== "undefined" && !!localStorage.getItem("token");

	return (
		<header className="w-full bg-black text-white py-4 px-6">
			<div className="max-w-6xl mx-auto flex items-center justify-between">
				<div className="text-2xl font-semibold">Uber</div>

				<div className="flex items-center gap-3">
					{/* show logout only when logged */}
					{isLogged && (
						<button
							id="logout"
							onClick={logout}
							className="bg-white text-black px-4 py-2 rounded-full font-medium"
						>
							Logout
						</button>
					)}
				</div>
			</div>
		</header>
	);
}
