import { Link } from 'react-router-dom';
import { useArticles } from '../../racc/useArticles';
function HomePage() {
  const { articles } = useArticles();

  return (
    <section className="hero">
      <div className="hero__band">
        <div className="hero__card">
          <h1 className="hero__title">
            <span>blog</span>
            <em>Manager</em>
          </h1>
          <p className="hero__text">
            Un blog personnel est un site web minimaliste permettant aux
            étudiants et jeunes professionnels de publier du texte et des
            images sans fioritures techniques. Il se concentre sur l'essentiel :
            la lecture et l'écriture, souvent sans système de commentaires
            complexe, sans publicités et avec un design épuré.
          </p>
          <p className="hero__text">
            Articles publiés jusqu'à présent : <strong>{articles.length}</strong>
          </p>
          <Link to="/new" className="btn btn--light">
            Écris ton premier article
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomePage;