import './App.css';
import { useState, useEffect, useRef } from 'react';

import Visual from './components/Visual/Visual.jsx';
import Inputs from './components/Inputs/Inputs.jsx';
import Control from './components/Control/Control.jsx';

function App() {
	const [bpm, setbpm] = useState(60);
	const [isPlaying, setIsPlaying] = useState(false);
	const [timeSign, setTimeSign] = useState(4);
	const [count, setCount] = useState(0);

	const intervalIdRef = useRef(null);

	useEffect(() => {
		if (intervalIdRef.current) {
			clearInterval(intervalIdRef.current);
		}
		const timing = (60 / bpm) * 1000;

		if (isPlaying) {
			intervalIdRef.current = setInterval(() => {
				setCount((prevcount) => {
					const newcount = (prevcount + 1) % timeSign;

					return newcount;
				});
			}, timing);
		}

		return () => {
			if (intervalIdRef.current) {
				clearInterval(intervalIdRef.current);
			}
		};
	}, [bpm, isPlaying, timeSign]);

	return (
		<>
			<Visual timeSign={timeSign} count={count} />
			<Inputs bpm={bpm} setbpm={setbpm} />
			<Control
				isPlaying={isPlaying}
				setIsPlaying={setIsPlaying}
				timeSign={timeSign}
				setTimeSign={setTimeSign}
			/>
		</>
	);
}

export default App;
