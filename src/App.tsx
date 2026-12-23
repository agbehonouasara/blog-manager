import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/pages/HomePage';
import ArticlesPage from './components/pages/ArticlePage';
import ArticleDetailPage from './components/pages/ArticleDetailPage';
import NewArticlePage from './components/pages/NewArticlePage';
import NotFoundPage from './components/pages/NotFoundPage';
function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/articles/:id" element={<ArticleDetailPage />} />
          <Route path="/new" element={<NewArticlePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
export default App;
