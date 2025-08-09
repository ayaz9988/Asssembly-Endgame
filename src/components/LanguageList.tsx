import clsx from "clsx";

export default function LanguageList(props: any) {
    const className = clsx("chip", props.isLost && "lost")
    const styles = {
        backgroundColor: props.backgroundColor,
        color: props.color,
    }
    return (
        <span
            className={className}
            style={styles}
        >
            {props.name}
        </span>
    );
}