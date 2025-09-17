export default function Visual({ beatNum }) {
	return (
		<div>
			{[...Array(beatNum)].map((_, index) => (
				<div key={index} className={` ${count === index ? '' : ''}`}></div>
			))}
		</div>
	);
}
