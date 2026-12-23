import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { CATEGORIES } from '../types/article';
import type { ArticleFormErrors, ArticleFormValues } from '../types/article';
import { validateArticle } from '../utils/validation';

interface ArticleFormProps {
  initialValues?: ArticleFormValues;
  submitLabel: string;
  onSubmit: (values: ArticleFormValues) => void;
  onCancel?: () => void;
}

const EMPTY_VALUES: ArticleFormValues = {
  title: '',
  category: 'Learning',
  content: '',
  author: '',
};

function ArticleForm({
  initialValues = EMPTY_VALUES,
  submitLabel,
  onSubmit,
  onCancel,
}: ArticleFormProps) {
  const [values, setValues] = useState<ArticleFormValues>(initialValues);
  const [errors, setErrors] = useState<ArticleFormErrors>({});

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const foundErrors = validateArticle(values);
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }
    onSubmit(values);
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__field">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && (
          <p id="title-error" className="form__error" role="alert">
            {errors.title}
          </p>
        )}
      </div>

      <div className="form__field">
        <label htmlFor="category">Category *</label>
        <select
          id="category"
          name="category"
          value={values.category}
          onChange={handleChange}
          aria-invalid={Boolean(errors.category)}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="form__error" role="alert">
            {errors.category}
          </p>
        )}
      </div>

      <div className="form__field">
        <label htmlFor="author">Author</label>
        <input
          id="author"
          name="author"
          type="text"
          value={values.author}
          onChange={handleChange}
          placeholder="Anonymous"
        />
      </div>

      <div className="form__field">
        <label htmlFor="content">Content *</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          value={values.content}
          onChange={handleChange}
          aria-invalid={Boolean(errors.content)}
          aria-describedby={errors.content ? 'content-error' : undefined}
        />
        {errors.content && (
          <p id="content-error" className="form__error" role="alert">
            {errors.content}
          </p>
        )}
      </div>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ArticleForm;
