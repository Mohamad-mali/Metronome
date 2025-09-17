import styles from './Control.module.css';

export default function Control({
	isPlaying,
	setIsPlaying,
	timeSign,
	setTimeSign,
	soundChoice,
	setSoundChoice,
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
		<div className={styles.container}>
			<select
				className={styles.sel}
				value={soundChoice}
				onChange={(e) => setSoundChoice(e.target.value)}
			>
				<option value="metronome">Metronome</option>
				<option value="hiHat">Hi-Hat</option>
				<option value="claps">Claps</option>
			</select>
			<button
				className={styles.btn}
				onClick={() => setIsPlaying((prev) => !prev)}
			>
				{isPlaying ? 'Stop' : 'Start'}
			</button>
			<input
				type="number"
				value={timeSign}
				className={styles.pu}
				onChange={handlerTS}
				onKeyDown={handleKey}
				onBlur={handleBlur}
			/>
		</div>
	);
}
