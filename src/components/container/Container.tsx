import styles from "./Container.module.css";
import type {ReactNode} from "react";

interface ContainerProps{
    className?: string,
    children: ReactNode;
}


export function Container({ children, className = "" }) {
    const classes = [styles.container, className].filter(Boolean).join(" ");
    return <div className={classes}>{children}</div>;
}