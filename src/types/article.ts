export const CATEGORIES = ['Learning', 'Project', 'Tech', 'Other'] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Article {
  id: string;
  title: string;
  category: Category;
  content: string;
  author: string;
  createdAt: string;
}

export type ArticleFormValues = Omit<Article, 'id' | 'createdAt'>;
export type ArticleFormErrors = Partial<
  Record<keyof ArticleFormValues, string>
>;

export type SortOrder = 'newest' | 'oldest';
export type CategoryFilter = Category | 'all';
