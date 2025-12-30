import styles from '../css/Button.module.scss';

export default function Button({ color, text, width = 200}) {
    // const color = props.color;
    // const minWidth = props.width;

    return <button className= {styles.button } style={{color: color, width :width}}>{text}</button>
}