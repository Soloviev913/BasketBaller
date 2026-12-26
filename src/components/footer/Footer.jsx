import { Container } from "../Container/Container";
import {Logo} from "../Logo/Logo.jsx";
import {Menu} from "../menu/Menu.jsx";
import styles from "./Footer.module.css";
import {Calls} from "../calls/Call.jsx";

export function Footer() {
    const handleScrollToTop = () =>{
        window.scrollTo({
           top:0,
           behavior: "smooth"
        });
    }

    return (
        <footer className={styles.footer}>
            <Container className={styles.footer__inner}>
                <Logo className = {styles.footer__inner} variant = "dark"/>
                <Menu/>
                <button type = "button" className={styles.buttonToTop} onClick={handleScrollToTop}
                        aria-label = "Наверх">
                    ↑
                </button>
                <Calls className = {styles.footer__actions}/>
            </Container>
        </footer>
    );
}