import ArticleForm from './ArticleForm';
import { useEffect } from 'react';
import type { Article, ArticleFormValues } from '../types/article';

interface EditModalProps {
  article: Article;
  onSave: (values: ArticleFormValues) => void;
  onClose: () => void;
}

function EditModal({ article, onSave, onClose }: EditModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-title"
      >
        <h2 id="edit-title">Modifier un article</h2>
        <ArticleForm
          initialValues={{
            title: article.title,
            category: article.category,
            content: article.content,
            author: article.author,
          }}
          submitLabel="Save changes"
          onSubmit={onSave}
          onCancel={onClose}
        />
      </div>
    </div>
  );
}

export default EditModal;
