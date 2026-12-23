import ArticleCard from './ArticleCard';
import type { Article } from '../types/article';

interface ArticleListProps {
  articles: Article[];
}

function ArticleList({ articles }: ArticleListProps) {
  if (articles.length === 0) {
    return <p>Pas d'article trouver.</p>;
  }

  return (
    <div className="grid">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}

export default ArticleList;
