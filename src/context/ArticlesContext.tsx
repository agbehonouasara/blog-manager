import { createContext } from 'react';
import type { Article, ArticleFormValues } from '../types/article';

export interface ArticlesContextValue {
  articles: Article[];
  addArticle: (values: ArticleFormValues) => Article;
  updateArticle: (id: string, values: ArticleFormValues) => void;
  deleteArticle: (id: string) => void;
  getArticle: (id: string) => Article | undefined;
}

export const ArticlesContext = createContext<ArticlesContextValue | null>(null);
