import styles from './Header.module.css';

import logo from '../../assets/metronome.png';

export default function Header({ isOn, handleToggle }) {
	return (
		<>
			<div className={styles.nav}>
				<div className={styles.logo}>
					<img src={logo} alt="Logo" width={50} height={50} />
				</div>
				<div>
					<label className={styles.switch}>
						<input type="checkbox" checked={isOn} onChange={handleToggle} />
						<span className={styles.slider}></span>
					</label>
				</div>
			</div>
		</>
	);
}
