import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section>
      <h1>404 – Page pas trouvé</h1>
      <p>La page que vous cherche n'existe pas</p>
      <Link to="/"> Retour à la page d'acceuil</Link>
    </section>
  );
}
export default NotFoundPage;
