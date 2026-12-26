import styles from ".//call.module.css";

export function Calls({className = ""}){
    const classes = [className].filter(Boolean).join(" ");
    return(
        <div className={classes}>
            <span>8 (800) 45-32-7759</span>
            <button className = {styles.orderCall} type="button">Заказать звонок</button>
        </div>
    );
}