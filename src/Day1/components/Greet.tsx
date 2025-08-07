type GreetProps = {
	name: string;
	age?: number; // optional prop
};

const Greet: React.FC<GreetProps> = ({ name, age }) => {
	return (
		<div className="text-lg">
			Hello, {name}! {age && `You are ${age} years old.`}
		</div>
	);
};

export default Greet;
