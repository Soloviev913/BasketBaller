import styles from './logo.module.css'
import logoHeader from "../../assets/images/logoBlue.png";
import logoFooter from "../../assets/images/logoWhite.png";

interface LogoProps {
    variant: "light" | "dark",
    className?: string;
}

export function Logo({className="",
                     variant = "light"}:LogoProps){

    const DARK = "dark";
    const imageSrc = variant === DARK ? logoFooter : logoHeader;

    const brandClasses = [styles.logo__title, styles[`logo--${variant}`]].filter(Boolean).join(" ");

    return (
      <a href = "/" className = {styles.logo}>
          <img src = {imageSrc} alt = 'logo'/>
          <span className = {styles.logo__text}>
              <span className = {brandClasses}>Баскетболлер</span>
              <span className={styles.logo__title}>Магазин баскетбольных товаров</span>
          </span>
      </a>
    );
}

// styles.logo__title