import styles from '../css/Card.module.scss'; // importer le module css

const Card = ({title, imageUrl, children}) => {
    // console.log(children);

    return (
        <article>
            <h2 className={styles.title}>{title}</h2>
            <img src={imageUrl} width={200}/>
            {children}
        </article>
    );
}


export default Card;
