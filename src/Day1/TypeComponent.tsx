import Greet from "./components/Greet";
import Button from "./components/Button";
import InputBox from "./components/Input";
import Card from "./components/Card";

export default function TypeComponent() {
	return (
		<div className="space-y-4 p-6">
			<Greet name="Khushi" age={22} />

			<Button text="Click Me" onClick={() => alert("Button Clicked!")} />

			<InputBox />

			<Card>
				<p>This is a child inside the Card component.</p>
			</Card>
		</div>
	);
}
