import { useEffect, useState } from "react";

type User = {
	id: number;
	name: string;
	email: string;
};

export default function UseEffect() {
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchUsers = async () => {
			try {
				const response = await fetch(
					"https://jsonplaceholder.typicode.com/users"
				);
				if (!response.ok) throw new Error("Failed to fetch users");

				const data: User[] = await response.json();
				setUsers(data);
			} catch (err: unknown) {
				if (err instanceof Error) setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		fetchUsers();
	}, []);

	if (loading) return <p>Loading users...</p>;
	if (error) return <p>Error: {error}</p>;

	return (
		<div className="p-4">
			<h1 className="text-xl font-bold mb-2">User List</h1>
			<ul className="list-disc ml-6">
				{users.map((user) => (
					<li key={user.id}>
						{user.name} – {user.email}
					</li>
				))}
			</ul>
		</div>
	);
}
