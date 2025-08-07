// Define a custom type
type UserRole = "admin" | "user" | "guest";

// Define an interface
interface Person {
	name: string;
	age: number;
	isStudent: boolean;
}
export default function Basic() {
	// Basic data types
	const userName: string = "Khushi";
	const age: number = 22;
	const isLoggedIn: boolean = true;

	// Arrays
	const hobbies: string[] = ["Reading", "Coding", "Traveling"];
	const scores: number[] = [90, 85, 88];

	// Object with interface
	const person: Person = {
		name: "Khushi",
		age: 22,
		isStudent: true,
	};

	// Any type (not recommended unless necessary)
	const randomValue: string | number | boolean = "Could be anything";

	// Union type
	const status: string | number = "active"; // could also be 1

	// Custom type
	const role: UserRole = "admin";

	return (
		<div className="p-6 font-sans">
			<h1 className="text-2xl font-bold mb-4 text-blue-600">
				TypeScript Variables Demo
			</h1>

			<p className="mb-2">
				<strong className="text-gray-700">Name:</strong> {userName}
			</p>
			<p className="mb-2">
				<strong className="text-gray-700">Age:</strong> {age}
			</p>
			<p className="mb-4">
				<strong className="text-gray-700">Logged In:</strong>{" "}
				{isLoggedIn ? "Yes" : "No"}
			</p>

			<h2 className="text-xl font-semibold mb-2 text-blue-500">Hobbies</h2>
			<ul className="list-disc list-inside mb-4 text-gray-800">
				{hobbies.map((hobby, index) => (
					<li key={index}>{hobby}</li>
				))}
			</ul>

			<h2 className="text-xl font-semibold mb-2 text-blue-500">Scores</h2>
			<p className="mb-4 text-gray-800">{scores.join(", ")}</p>

			<h2 className="text-xl font-semibold mb-2 text-blue-500">
				Person Object
			</h2>
			<p className="mb-4 text-gray-800">
				Name: {person.name}, Age: {person.age}, Student:{" "}
				{person.isStudent ? "Yes" : "No"}
			</p>

			<p className="mb-2">
				<strong className="text-gray-700">Random Value (union):</strong>{" "}
				{randomValue}
			</p>
			<p className="mb-2">
				<strong className="text-gray-700">Status (union):</strong> {status}
			</p>
			<p className="mb-2">
				<strong className="text-gray-700">User Role (custom type):</strong>{" "}
				{role}
			</p>
		</div>
	);
}
