import Button from "@components/Button";
import img6 from "../assets/Img6.png";
import RegisterForm from "@components/RegisterForm";

export default function RegisterPage() {
	return (
		<main className="px-10">
			<section className="flex justify-center items-center gap-4 py-4">
				<Button message="Iniciar Sesión" to="/auth/login" />
				<Button message="Registrarse" to="/auth/register" />
			</section>

			<article className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-6 md:gap-8">
				{/* Left: image/welcome - centered inside its column */}
				<section className="login-section hidden md:flex flex-col items-center p-4 text-center w-1/2">
					<h2 className="title">¡Bienvenido!</h2>
					<p className="mb-4">Regístrate como pasajero o conductor para empezar con Uber</p>
					<img src={img6} alt="uber" className="max-w-sm rounded-2xl mx-auto" />
				</section>

				{/* Right: register form, centered within its column */}
				<section className="w-full md:w-1/2 flex justify-center">
					<RegisterForm />
				</section>
			</article>
		</main>
	);
}
