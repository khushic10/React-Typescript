import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
	return (
		<div className="min-h-screen flex flex-col">
			<Navbar />
			<div className="flex-grow flex items-center justify-center bg-gray-100">
				<Outlet />
			</div>
		</div>
	);
}
