"use client";
import CaroGame from "./game/page";

export default function Home() {
	return (
		<div className="w-full flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-pink-100">
			<CaroGame />
		</div>
	);
}
