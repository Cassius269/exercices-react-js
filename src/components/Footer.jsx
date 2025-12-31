import '../css/Footer.module.scss'; // Import du module SCSS du footer

const Footer = () => {
    const date = new Date();

    return (
        <footer>
            <p>Developpé avec <i>React</i> - { date.getFullYear() }</p>
        </footer>
    );
}

export default Footer;