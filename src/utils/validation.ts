import { CATEGORIES } from '../types/article';
import type { ArticleFormErrors, ArticleFormValues } from '../types/article';

export function validateArticle(values: ArticleFormValues): ArticleFormErrors {
  const errors: ArticleFormErrors = {};
  if (!values.title.trim()) {
    errors.title = 'Le titre est requis.';
  }
  if (!CATEGORIES.includes(values.category)) {
    errors.category = 'Veuillez choisir votre category';
  }
  if (!values.content.trim()) {
    errors.content = 'Le contenue est obligatoirement requis.';
  }
  return errors;
}
