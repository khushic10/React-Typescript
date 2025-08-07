type CardProps = {
	children: React.ReactNode;
};

const Card: React.FC<CardProps> = ({ children }) => {
	return <div className="p-4 border rounded shadow">{children}</div>;
};

export default Card;
