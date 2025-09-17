import styles from './Visual.module.css';

export default function Visual({ timeSign, count }) {
	return (
		<div className={styles.containerBall}>
			{[...Array(timeSign)].map((_, index) => (
				<div
					key={index}
					className={`${styles.ball} ${
						count === index ? styles.active : styles.deactive
					}`}
				></div>
			))}
		</div>
	);
}
