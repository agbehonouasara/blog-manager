import { useMemo, useState } from 'react';
import ArticleList from '../ArticleList';
import SearchBar from '../SearchBar';
import { useArticles } from '../../racc/useArticles';
import type { CategoryFilter, SortOrder } from '../../types/article';

function ArticlesPage() {
  const { articles } = useArticles();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [sort, setSort] = useState<SortOrder>('newest');

  const visibleArticles = useMemo(() => {
    const term = search.trim().toLowerCase();
    return articles
      .filter((a) => a.title.toLowerCase().includes(term))
      .filter((a) => category === 'all' || a.category === category)
      .sort((a, b) =>
        sort === 'newest'
          ? b.createdAt.localeCompare(a.createdAt)
          : a.createdAt.localeCompare(b.createdAt),
      );
  }, [articles, search, category, sort]);

  return (
    <section>
      <h1>Articles</h1>
      <SearchBar
        search={search}
        category={category}
        sort={sort}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />
      <ArticleList articles={visibleArticles} />
    </section>
  );
}

export default ArticlesPage;
