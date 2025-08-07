import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
	const [openDropdown, setOpenDropdown] = useState<string | null>(null);

	const handleToggle = (day: string) => {
		setOpenDropdown((prev) => (prev === day ? null : day));
	};

	const dayContents: Record<string, string[]> = {
		"Day 1": ["Basic", "UseState", "UseEffect", "Type Component"],
		"Day 2": [],
		"Day 3": [],
		"Day 4": [],
		"Day 5": [],
		"Day 6": [],
		"Day 8": [],
	};

	const formatPath = (day: string, label: string) =>
		`/${day.toLowerCase().replace(/\s+/g, "")}/${label
			.toLowerCase()
			.replace(/\s+/g, "-")}`;

	return (
		<nav className="bg-gray-900 px-6 py-3 shadow-md font-sans">
			<ul className="flex items-center gap-6 list-none m-0 p-0">
				{Object.entries(dayContents).map(([day, topics]) => (
					<li
						key={day}
						className="relative text-white font-semibold px-4 py-2 rounded-md cursor-pointer hover:bg-gray-800 transition-colors"
						onClick={() => handleToggle(day)}
					>
						{day}
						<ul
							className={`absolute top-full left-0 bg-gray-800 mt-2 rounded-lg shadow-lg min-w-[200px] z-50 ${
								openDropdown === day ? "block" : "hidden"
							}`}
						>
							{topics.map((topic, index) => (
								<li
									key={index}
									className="border-b border-white/10 last:border-b-0 hover:bg-gray-700 transition-colors"
								>
									<Link
										to={formatPath(day, topic)}
										className="block px-5 py-2 text-white text-sm w-full h-full"
									>
										{topic}
									</Link>
								</li>
							))}
						</ul>
					</li>
				))}
			</ul>
		</nav>
	);
};

export default Navbar;
