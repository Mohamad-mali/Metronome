export default function Control({
	isPlaying,
	setIsPlaying,
	timeSign,
	setTimeSign,
}) {
	function handlerTS(e) {
		setTimeSign(e.target.value);
	}

	return (
		<>
			<button> note select</button>
			<button onClick={() => setIsPlaying((prev) => !prev)}>
				{isPlaying ? 'Stop' : 'Start'}
			</button>
			<input type="number" value={timeSign} onChange={handlerTS} />
		</>
	);
}
