import { useState } from 'react';

export default function Inputs() {
	const [bpm, setbpm] = useState(60);
	const [isediting, setIsediting] = useState(false);

	function valueHandler(val) {
		if (val > 200) return 200;
		if (val < 40) return 40;
		return val;
	}

	const handleInput = (e) => {
		let val = e.target.value;
		setbpm(val);
	};
	const handleKey = (e) => {
		let val = e.target.value;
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
		<>
			<div>
				{isediting ? (
					<input
						type="number"
						value={bpm}
						onChange={handleInput}
						onKeyDown={handleKey}
						onBlur={handleBlur}
					/>
				) : (
					<span
						onClick={() => {
							setIsediting(true);
						}}
					>
						{bpm}
					</span>
				)}
			</div>
			<div>
				<button onClick={decrease}>-</button>
				<input
					type="range"
					min={40}
					max={200}
					value={bpm}
					onChange={handleRange}
				/>
				<button onClick={increase}>+</button>
			</div>
		</>
	);
}
