import { useState } from "react";

const InputBox: React.FC = () => {
	const [value, setValue] = useState<string>("");

	return (
		<input
			type="text"
			value={value}
			onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
				setValue(e.target.value)
			}
			className="border px-3 py-2 rounded"
			placeholder="Type something..."
		/>
	);
};

export default InputBox;
