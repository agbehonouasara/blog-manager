import { useEffect, useState, type ReactNode } from 'react';
import type { Article, ArticleFormValues } from '../types/article';
import { loadArticles, saveArticles } from '../utils/storage';
import { ArticlesContext } from './ArticlesContext';

interface ArticlesProviderProps {
  children: ReactNode;
}
export function ArticlesProvider({ children }: ArticlesProviderProps) {
  const [articles, setArticles] = useState<Article[]>(loadArticles);
  useEffect(() => {
    saveArticles(articles);
  }, [articles]);

  const addArticle = (values: ArticleFormValues): Article => {
    const article: Article = {
      ...values,
      title: values.title.trim(),
      content: values.content.trim(),
      author: values.author.trim() || 'Anonymous',
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setArticles((prev) => [article, ...prev]);
    return article;
  };
  const updateArticle = (id: string, values: ArticleFormValues): void => {
    setArticles((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              ...values,
              title: values.title.trim(),
              content: values.content.trim(),
              author: values.author.trim() || 'Anonymous',
            }
          : a,
      ),
    );
  };

  const deleteArticle = (id: string): void => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const getArticle = (id: string): Article | undefined =>
    articles.find((a) => a.id === id);

  return (
    <ArticlesContext.Provider
      value={{ articles, addArticle, updateArticle, deleteArticle, getArticle }}
    >
      {children}
    </ArticlesContext.Provider>
  );
}
