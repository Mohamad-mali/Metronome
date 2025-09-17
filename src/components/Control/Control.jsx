export default function Control({
	isPlaying,
	setIsPlaying,
	timeSign,
	setTimeSign,
}) {
	function handlerTS(e) {
		const val = Number(e.target.value);
		setTimeSign((p) => val);
		console.log(timeSign);
	}

	function valueHandler(val) {
		if (val > 8) return 8;
		if (val < 1) return 1;
		return val;
	}
	const handleKey = (e) => {
		let val = Number(e.target.value);
		if (e.key === 'Enter') {
			setTimeSign(valueHandler(val));
		}
	};
	const handleBlur = () => {
		const val = timeSign;
		setTimeSign(valueHandler(val));
	};

	return (
		<>
			<button> note select</button>
			<button onClick={() => setIsPlaying((prev) => !prev)}>
				{isPlaying ? 'Stop' : 'Start'}
			</button>
			<input
				type="number"
				value={timeSign}
				onChange={handlerTS}
				onKeyDown={handleKey}
				onBlur={handleBlur}
			/>
		</>
	);
}
