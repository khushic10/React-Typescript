import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Basic from "./Day1/Basic";
import Home from "./Home";
import UseState from "./Day1/UseState";
import UseEffect from "./Day1/UseEffect";
import TypeComponent from "./Day1/TypeComponent";

export default function Path() {
	return (
		<div>
			<Routes>
				<Route path="/" element={<Layout />}>
					<Route index element={<Home />} />
					<Route path="/day1/basic" element={<Basic />} />
					<Route path="/day1/usestate" element={<UseState />} />
					<Route path="/day1/useEffect" element={<UseEffect />} />
					<Route path="/day1/type-Component" element={<TypeComponent />} />
				</Route>
			</Routes>
		</div>
	);
}
