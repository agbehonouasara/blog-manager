import { useNavigate } from 'react-router-dom';
import ArticleForm from '../ArticleForm';
import { useArticles } from '../../racc/useArticles';
import type { ArticleFormValues } from '../../types/article';

function NewArticlePage() {
  const { addArticle } = useArticles();
  const navigate = useNavigate();

  const handleSubmit = (values: ArticleFormValues) => {
    const article = addArticle(values);
    navigate(`/articles/${article.id}`);
  };

  return (
    <section>
      <h1>Nouvelle article</h1>
      <ArticleForm submitLabel="Publish" onSubmit={handleSubmit} />
    </section>
  );
}

export default NewArticlePage;
