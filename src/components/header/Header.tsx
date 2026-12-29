import  {Container}  from "../container/Container";
import  {Logo}  from "../logo/Logo";
import {Menu} from "../menu/Menu";
import {Call} from "../calls/Call.tsx";

import cart from "../../assets/images/Cart.png";

import styles from "./Header.module.css";
// import styles from "../../logo.module.css";



// interface ContainerProps{
//
// }

export function Header() {
    const formatted: string = new Intl.NumberFormat("ru-RU").format(3243);

    return (
        <header className={styles.header}>
            <Container className={styles.header__inner}>

                <Logo variant = "light"/>
                <Menu/>
                <Call className = {styles.header__actions}/>
                <div className={styles.cart}>
                    <img src={cart} alt = "Корзина"/>
                    <span>{formatted} руб.</span>
                </div>
            </Container>
        </header>
    );
}
