import styles from "../menu/menu.module.css";

export function Menu(){
    return (
        <nav className={styles.menu__nav} aria-label="Основная навигация">
            <a href="#balls">Мячи</a>
            <a href="#Sneakers">Кроссовки</a>
            <a href="#t-shirts">Майки</a>
            <a href="#shorts">Шорты</a>
            <a href="#more">...</a>
        </nav>
    );
}