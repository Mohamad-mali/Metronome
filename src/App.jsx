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
	const [soundChoice, setSoundChoice] = useState('metronome');

	const intervalIdRef = useRef(null);
	const sounds = useRef({
		metronome: new Audio('/Sounds/Sound1.mp3'),
		hiHat: new Audio('/Sounds/Sound2.mp3'),
		claps: new Audio('/Sounds/Sound3.mp3'),
	});

	useEffect(() => {
		if (intervalIdRef.current) {
			clearInterval(intervalIdRef.current);
		}
		const timing = (60 / bpm) * 1000;

		if (isPlaying) {
			intervalIdRef.current = setInterval(() => {
				setCount((prevcount) => {
					const newcount = (prevcount + 1) % timeSign;

					const sound = sounds.current[soundChoice];
					if (sound) {
						sound.currentTime = 0;
						sound.play();
					}

					return newcount;
				});
			}, timing);
		}

		return () => {
			if (intervalIdRef.current) {
				clearInterval(intervalIdRef.current);
			}
		};
	}, [bpm, isPlaying, timeSign, soundChoice]);

	return (
		<>
			<Visual timeSign={timeSign} count={count} />
			<Inputs bpm={bpm} setbpm={setbpm} />
			<Control
				isPlaying={isPlaying}
				setIsPlaying={setIsPlaying}
				timeSign={timeSign}
				setTimeSign={setTimeSign}
				soundChoice={soundChoice}
				setSoundChoice={setSoundChoice}
			/>
		</>
	);
}

export default App;
