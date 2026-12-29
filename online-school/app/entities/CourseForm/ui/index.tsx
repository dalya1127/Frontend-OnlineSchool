'use client'
import CourseProps from '../model/CourseProps';
import styles from './index.module.css';

export default function CourseForm(data: CourseProps) {
    return (
        <div className={styles.main}>
            <div className={styles.top}>
                <div className={styles.placeIcon}>
                    <span className={styles.level}>{`${data.countLessonCompleted} из ${data.countLessonAll}`}</span>
                    <span className={styles.level}>{data.isPurchased ? 'Приобретен' : 'Не приобретен'}</span>
                </div>
            </div>
            <div className={styles.medium}>
                <h3 className={styles.name}>{data.name}</h3>
                <p className={styles.description}>{data.description}</p>
                { data.isPurchased ?
                    <>
                        <div className={styles.placeProgress}>
                            <p className={styles.progressText}>Ваш прогресс</p>
                            <p className={styles.progressPrecent}>{`${data.progress ?? 0}%`}</p>
                        </div>
                        <div className={styles.progress}>
                            <div className={styles.progress__bar} style={{"width":`${data.progress ?? 0}%`}}>
                            </div>
                        </div>
                    </>
                    :
                    <div className={styles.placeCountLesson}>
                        <p className={styles.countLessonText}>{`Количество уроков: ${data.countLessonAll}`}</p>
                    </div>
                }
                <div className={styles.divider}></div>
            </div>

            <div className={styles.bottom}>
                <button className={styles.button}>
                    {data.isPurchased ? "Продолжить" : "Купить"}
                    </button>
            </div>
        </div>
    )
}

