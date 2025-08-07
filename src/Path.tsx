import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Basic from "./Day1/Basic";
import Home from "./Home";

export default function Path() {
	return (
		<div>
			<Routes>
				<Route path="/" element={<Layout />}>
					<Route index element={<Home />} />
					<Route path="/day1/basic" element={<Basic />} />
				</Route>
			</Routes>
		</div>
	);
}
