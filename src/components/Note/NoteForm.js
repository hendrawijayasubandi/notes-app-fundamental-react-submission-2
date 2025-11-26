import React from 'react';
import useInput from '../../hooks/useInput';
import Input from '../Common/Input';
import { useLocale } from '../../contexts/LocaleContext';

const NoteForm = ({ onSubmit, loading }) => {
    const [title, onTitleChange] = useInput('');
    const [body, onBodyChange] = useInput('');
    const { locale } = useLocale();

    const translations = {
        id: {
            title: 'Judul Catatan',
            body: 'Isi Catatan',
            placeholderTitle: 'Masukkan judul catatan...',
            placeholderBody: 'Tulis catatan Anda di sini...',
            submit: 'Buat Catatan',
            submitting: 'Membuat...'
        },
        en: {
            title: 'Note Title',
            body: 'Note Content',
            placeholderTitle: 'Enter note title...',
            placeholderBody: 'Write your note here...',
            submit: 'Create Note',
            submitting: 'Creating...'
        }
    };

    const t = translations[locale];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim() && body.trim()) {
            onSubmit({ title, body });
            onTitleChange({ target: { value: '' } });
            onBodyChange({ target: { value: '' } });
        }
    };

    return (
        <div className="form-container">
            <h2 className="form-title">{t.submit}</h2>
            <form onSubmit={handleSubmit}>
                <Input
                    label={t.title}
                    value={title}
                    onChange={onTitleChange}
                    placeholder={t.placeholderTitle}
                    required
                />
                <div className="form-group">
                    <label className="form-label">{t.body}</label>
                    <textarea
                        className="form-input"
                        value={body}
                        onChange={onBodyChange}
                        placeholder={t.placeholderBody}
                        rows="6"
                        required
                        style={{ resize: 'vertical' }}
                    />
                </div>
                <button
                    type="submit"
                    className="submit-button"
                    disabled={loading || !title.trim() || !body.trim()}
                >
                    {loading ? t.submitting : t.submit}
                </button>
            </form>
        </div>
    );
};

export default NoteForm;
