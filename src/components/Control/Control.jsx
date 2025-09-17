import { useState } from 'react';

export default function Control() {
	const [isPlaying, setIsPlaying] = useState(false);
	const [timeSign, setTimeSign] = useState(4);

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
