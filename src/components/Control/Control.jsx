import { useState } from 'react';

export default function Control() {
	const [isPlaying, setIsPlaying] = useState(false);

	return (
		<>
			<button> note select</button>
			<button onClick={() => setIsPlaying((prev) => !prev)}>
				{isPlaying ? 'Stop' : 'Start'}
			</button>
			<button>no. beats</button>
		</>
	);
}
