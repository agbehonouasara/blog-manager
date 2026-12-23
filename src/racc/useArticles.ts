import { useContext } from 'react';
import { ArticlesContext } from '../context/ArticlesContext';

export function useArticles() {
  const context = useContext(ArticlesContext);
  if (!context) {
    throw new Error('useArticles must be used inside an ArticlesProvider');
  }
  return context;
}
