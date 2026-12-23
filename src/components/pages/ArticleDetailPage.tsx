import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import EditModal from '../EditModal';
import { useArticles } from '../../racc/useArticles';
import type { ArticleFormValues } from '../../types/article';
import { formatDate } from '../../utils/format';

function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getArticle, updateArticle, deleteArticle } = useArticles();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const article = id ? getArticle(id) : undefined;

  if (!article) {
    return (
      <section>
        <h1>Article inconnue</h1>
        <Link to="/articles">RETOUR </Link>
      </section>
    );
  }

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Delete "${article.title}"? This action cannot be undone.`,
    );
    if (!confirmed) return;
    deleteArticle(article.id);
    navigate('/articles');
  };

  const handleSave = (values: ArticleFormValues) => {
    updateArticle(article.id, values);
    setIsEditing(false);
  };

  return (
    <article className="detail">
      <Link to="/articles">retour</Link>
      <span className="card__category">{article.category}</span>
      <h1>{article.title}</h1>
      <p className="card__meta">
        By {article.author} · {formatDate(article.createdAt)}
      </p>
      <p className="detail__content">{article.content}</p>

      <div className="form__actions">
        <button className="btn btn--primary" onClick={() => setIsEditing(true)}>
          Modifier
        </button>
        <button className="btn btn--danger" onClick={handleDelete}>
          supprimer
        </button>
      </div>

      {isEditing && (
        <EditModal
          article={article}
          onSave={handleSave}
          onClose={() => setIsEditing(false)}
        />
      )}
    </article>
  );
}

export default ArticleDetailPage;
