export default function Visual({ beatNum, count }) {
	return (
		<div>
			{[...Array(beatNum)].map((_, index) => (
				<div key={index} className={` ${count === index ? '' : ''}`}></div>
			))}
		</div>
	);
}
