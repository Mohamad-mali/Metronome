import './App.css';
import { useState } from 'react';

import Visual from './components/Visual/Visual.jsx';
import Inputs from './components/Inputs/Inputs.jsx';
import Control from './components/Control/Control.jsx';

function App() {
	const [bpm, setbpm] = useState(60);
	const [isPlaying, setIsPlaying] = useState(false);
	const [timeSign, setTimeSign] = useState(4);
	const [count, setCount] = useState(0);

	return (
		<>
			<Visual beatNum={timeSign} count={count} />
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
