import styles from "./call.module.css";

interface CallProps{
    className?: string;
}

export function Call({className = ""}:CallProps){
    const classes = [className].filter(Boolean).join(" ");
    return(
        <div className={classes}>
            <span>8 (800) 45-32-7759</span>
            <button className = {styles.orderCall} type="button">Заказать звонок</button>
        </div>
    );
}