import { createRoot } from 'react-dom/client'
import './css/index.scss'
import SayHello from './components/SayHello';
import Footer from './components/Footer';
import Button from './components/Button';

const root = createRoot(document.querySelector("#root"));

root.render(
  <>
  <main>
    <SayHello />
    <Button text="Cliquez-moi" color="blue" width="600px" />
    <Button text="Valider" color="green" />
    <Button text="Annuler" color="red" />
  </main>
    <Footer />
  </>
);
