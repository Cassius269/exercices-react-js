import { createRoot } from 'react-dom/client'
import './css/index.scss' // Import du style global de l'application
import SayHello from './components/SayHello';
import Footer from './components/Footer';
import Button from './components/Button';
import Card from './components/Card';
import articles from './data/articles.json';
const root = createRoot(document.querySelector("#root"));

root.render(
  <>
  <main>
    <SayHello />
    <Button text="Cliquez-moi" color="blue" width="600px" />
    <Button text="Valider" color="green" />
    <Button text="Annuler" color="red" />
    
    <div id='divArticles'>
      <Card title="Photographie représentant une vase de roses" imageUrl="https://images.pexels.com/photos/34041266/pexels-photo-34041266.jpeg">
       <p>Les significations d'une rose:</p>
       <ul>
        <li>Une rose signifie l'amour</li>
        <li>Une rose est un élément de galanterie amoureuse</li>
        <li>Une rose sent bon</li>
       </ul>
      </Card>
      <Card title="Photographie représentant une vase de roses" imageUrl="https://images.pexels.com/photos/34041266/pexels-photo-34041266.jpeg">
        <p>La Photographie a été rendue publique par son auteur le photographe <i>Feyza  Altun</i> en septembre 2025</p>
        <p>L'auteur a photographie des roses dans une vase posées sur une table. La scène laisse voir que le lieu serait probablement un hotel ou une maison</p>
        <button>Découvrir l'auteur</button>
      </Card>
    
      <Card title={articles[0].title} imageUrl={articles[0].imageUrl}>
        <p>{articles[0].content}</p>
      </Card>
    </div>
  </main>
    <Footer />
  </>
);
