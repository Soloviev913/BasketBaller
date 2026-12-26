import  {Container}  from "../Container/Container";
import  {Logo}  from "../Logo/Logo";
import {Menu} from "../menu/Menu.jsx";
import {Calls} from "../calls/Call.jsx";

import cart from "../../assets/images/Cart.png";

import styles from "./Header.module.css";
// import styles from "../../logo.module.css";

export function Header() {
    const formatted = new Intl.NumberFormat("ru-RU").format(3243);

    return (
        <header className={styles.header}>
            <Container className={styles.header__inner}>

                <Logo variant = "light"/>
                <Menu/>
                <Calls className = {styles.header__actions}/>
                <div className={styles.cart}>
                    <img src={cart} alt = "Корзина"/>
                    <span>{formatted} руб.</span>
                </div>
            </Container>
        </header>
    );
}
