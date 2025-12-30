const Footer = () => {
    const date = new Date;

    return (
        <footer>
            <p>Developpé avec <i>React</i> - { date.getFullYear() }</p>
        </footer>
    );
}

export default Footer;