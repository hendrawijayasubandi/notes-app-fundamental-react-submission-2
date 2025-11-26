import React from 'react';
import { useLocale } from '../../contexts/LocaleContext';

const NoteCard = ({ note, onArchive, onDelete, onDetail }) => {
    const { locale } = useLocale();

    const translations = {
        id: {
            archive: 'Arsipkan',
            unarchive: 'Batal Arsip',
            delete: 'Hapus',
            detail: 'Detail',
            archived: 'Diarsipkan'
        },
        en: {
            archive: 'Archive',
            unarchive: 'Unarchive',
            delete: 'Delete',
            detail: 'Detail',
            archived: 'Archived'
        }
    };

    const t = translations[locale];

    const formatDate = (dateString) => {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', options);
    };

    return (
        <div className="note-card">
            <h3 className="note-title">{note.title}</h3>
            <p className="note-body">
                {note.body.length > 100 ? `${note.body.substring(0, 100)}...` : note.body}
            </p>
            <div className="note-date">{formatDate(note.createdAt)}</div>
            {note.archived && (
                <div style={{ color: 'var(--info-color)', marginBottom: '1rem' }}>
                    {t.archived}
                </div>
            )}
            <div className="note-actions">
                <button
                    className="action-button archive-button"
                    onClick={() => onArchive(note.id)}
                >
                    {note.archived ? t.unarchive : t.archive}
                </button>
                <button
                    className="action-button"
                    onClick={() => onDetail(note.id)}
                >
                    {t.detail}
                </button>
                <button
                    className="action-button delete-button"
                    onClick={() => onDelete(note.id)}
                >
                    {t.delete}
                </button>
            </div>
        </div>
    );
};

export default NoteCard;
