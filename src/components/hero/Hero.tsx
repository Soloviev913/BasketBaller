import { useState } from "react";
import {Container} from "../container/Container";
import styles from "./hero.module.css";
import crossImg from "../../assets/images/cross.png";
import backCrossImg from "../../assets/images/backCross.png";


interface Slide{
    id : string;
    title: string;
    text : string;
    shoe: string;
    bg: string;
    alt: string;
}

const SLIDES: Slide[] = [
    {
        id: "aj1",
        title: "Nike Air Jordan 1",
        text: "Верх из натуральной кожи с лёгкой амортизацией",
        shoe: crossImg,
        bg: backCrossImg,
        alt: "Кроссовки Nike Air Jordan 1"
    }
];
export function Hero(){
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const current = SLIDES[activeIndex];
    return(
        <section>
            <Container className={styles.hero__inner}>
                <div className={styles.hero__content}>
                    <h1 className={styles.hero__title}>
                        Оригинальные и дешёвые товары для спортсменов
                    </h1>
                    <p className={styles.hero__subtitle}>
                        Мы собрали настоящие вещи от лучших брендов, чтобы
                        порадовать вас качественным товаром
                    </p>
                    <a href="#catalog">Смотреть каталог</a>
                </div>
                {/*///////////////////////////*/}

                <div className={styles.hero__media}>
                    <div className={styles.hero__stage}>
                        <div
                            className={styles.hero__backdrop}
                            style={{ backgroundImage: `url(${current.bg})` }}
                        >
                            <span className={styles.hero__badge}>{current.title}</span>
                            <p className={styles.hero__caption}>{current.text}</p>
                        </div>

                        <img
                            src={current.shoe}
                            alt={current.alt}
                            className={styles.hero__shoe}
                        />
                    </div>
                    <div
                        className={styles.hero__dots}
                        role="tablist"
                        aria-label="Переключение слайдов"
                    >
                        {SLIDES.map((slide, index) => (
                            <button
                                key={slide.id}
                                type="button"
                                role="tab"
                                aria-selected={index === activeIndex}
                                aria-label={`Слайд ${index + 1}`}
                                className={`${styles.hero__dot} ${
                                    index === activeIndex ? styles["hero__dot--active"] : ""
                                }`}
                                onClick={() => setActiveIndex(index)}
                            />
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}