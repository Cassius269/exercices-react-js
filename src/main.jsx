import { createRoot } from 'react-dom/client'
import './css/index.css'
import SayHello from './components/SayHello';
import Footer from './components/Footer';

const root = createRoot(document.querySelector("#root"));

root.render(
  <>
  <main>
    <SayHello />
  </main>
    <Footer />
  </>
);
