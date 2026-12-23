import { Link } from 'react-router-dom';
import type { Article } from '../types/article';
import { formatDate } from '../utils/format';

interface ArticleCardProps {
  article: Article;
}

const EXCERPT_LENGTH = 120;

function ArticleCard({ article }: ArticleCardProps) {
  const excerpt =
    article.content.length > EXCERPT_LENGTH
      ? `${article.content.slice(0, EXCERPT_LENGTH)}…`
      : article.content;

  return (
    <Link to={`/articles/${article.id}`} className="card">
      <span className="card__category">{article.category}</span>
      <h2 className="card__title">{article.title}</h2>
      <p className="card__excerpt">{excerpt}</p>
      <p className="card__meta">
        {article.author} · {formatDate(article.createdAt)}
      </p>
    </Link>
  );
}

export default ArticleCard;
