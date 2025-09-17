import { useState } from 'react';

import styles from './Inputs.module.css';

export default function Inputs({ bpm, setbpm }) {
	const [isediting, setIsediting] = useState(false);

	function valueHandler(val) {
		if (val > 200) return 200;
		if (val < 40) return 40;
		return val;
	}

	const handleInput = (e) => {
		let val = Number(e.target.value);
		setbpm(val);
	};
	const handleKey = (e) => {
		let val = Number(e.target.value);
		if (e.key === 'Enter') {
			setIsediting(false);
			setbpm(valueHandler(val));
		}
	};
	const handleBlur = () => {
		const val = bpm;
		setIsediting(false);
		setbpm(valueHandler(val));
	};
	const handleRange = (e) => {
		setbpm(Number(e.target.value));
	};

	const decrease = () => {
		setbpm((prev) => valueHandler(prev - 1));
	};
	const increase = () => {
		setbpm((prev) => valueHandler(prev + 1));
	};

	return (
		<div className={styles.container}>
			<div className={styles.inContainer}>
				{isediting ? (
					<input
						type="number"
						value={bpm}
						onChange={handleInput}
						onKeyDown={handleKey}
						onBlur={handleBlur}
						className={styles.pu}
					/>
				) : (
					<span
						className={styles.in}
						onClick={() => {
							setIsediting(true);
						}}
					>
						{bpm}
					</span>
				)}
			</div>
			<div className={styles.in2Container}>
				<button className={styles.btn} onClick={decrease}>
					-
				</button>
				<input
					type="range"
					min={40}
					max={200}
					value={bpm}
					onChange={handleRange}
					className={styles.slider}
				/>
				<button className={styles.btn} onClick={increase}>
					+
				</button>
			</div>
		</div>
	);
}
