import { useState } from "react";

// Type for object state
interface User {
	name: string;
	age: number;
}

export default function UseState() {
	const [count, setCount] = useState<number>(0);
	const [name, setName] = useState<string>("Khushi");
	const [isVisible, setIsVisible] = useState<boolean>(true);
	const [items, setItems] = useState<string[]>([]);
	const [user, setUser] = useState<User>({ name: "Khushi", age: 22 });

	return (
		<div className="min-h-screen bg-gray-100 p-6 font-sans">
			<div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6 space-y-8">
				<h1 className="text-3xl font-bold text-center text-blue-600">
					UseState in TypeScript
				</h1>

				{/* Number State */}
				<div className="space-y-2">
					<h2 className="text-xl font-semibold">Count: {count}</h2>
					<button
						onClick={() => setCount(count + 1)}
						className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
					>
						+ Increment
					</button>
				</div>

				{/* String State */}
				<div className="space-y-2">
					<h2 className="text-xl font-semibold">Name: {name}</h2>
					<input
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
						placeholder="Enter name"
					/>
				</div>

				{/* Boolean State */}
				<div className="space-y-2">
					<h2 className="text-xl font-semibold">
						Visible:{" "}
						<span className={isVisible ? "text-green-600" : "text-red-600"}>
							{isVisible ? "Yes" : "No"}
						</span>
					</h2>
					<button
						onClick={() => setIsVisible(!isVisible)}
						className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
					>
						Toggle Visibility
					</button>
				</div>

				{/* Array State */}
				<div className="space-y-2">
					<h2 className="text-xl font-semibold">Items:</h2>
					<ul className="list-disc pl-6 text-gray-700">
						{items.length === 0 ? (
							<li>No items</li>
						) : (
							items.map((item, index) => <li key={index}>{item}</li>)
						)}
					</ul>
					<button
						onClick={() => setItems([...items, `Item ${items.length + 1}`])}
						className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
					>
						Add Item
					</button>
				</div>

				{/* Object State */}
				<div className="space-y-2">
					<h2 className="text-xl font-semibold">User Info</h2>
					<p className="text-gray-700">Name: {user.name}</p>
					<p className="text-gray-700">Age: {user.age}</p>
					<button
						onClick={() => setUser({ ...user, age: user.age + 1 })}
						className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
					>
						Increase Age
					</button>
				</div>
			</div>
		</div>
	);
}
