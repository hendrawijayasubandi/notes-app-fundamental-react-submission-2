import React, { useState, useEffect } from 'react';
import { useLocale } from '../contexts/LocaleContext';
import Loading from '../components/Layout/Loading';
import { getNote, archiveNote, unarchiveNote, deleteNote } from '../utils/network-data';

const NoteDetail = ({ noteId, onBack, onDelete }) => {
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const { locale } = useLocale();

    const translations = {
        id: {
            back: 'Kembali',
            archive: 'Arsipkan',
            unarchive: 'Batal Arsip',
            delete: 'Hapus',
            created: 'Dibuat pada',
            archived: 'Catatan ini diarsipkan'
        },
        en: {
            back: 'Back',
            archive: 'Archive',
            unarchive: 'Unarchive',
            delete: 'Delete',
            created: 'Created at',
            archived: 'This note is archived'
        }
    };

    const t = translations[locale];

    useEffect(() => {
        fetchNote();
    }, [noteId]);

    const fetchNote = async () => {
        setLoading(true);
        const { error, data } = await getNote(noteId);
        if (!error) {
            setNote(data);
        }
        setLoading(false);
    };

    const handleArchive = async () => {
        if (note.archived) {
            await unarchiveNote(noteId);
        } else {
            await archiveNote(noteId);
        }
        onBack();
    };

    const handleDelete = async () => {
        if (window.confirm(
            locale === 'id'
                ? 'Apakah Anda yakin ingin menghapus catatan ini?'
                : 'Are you sure you want to delete this note?'
        )) {
            await deleteNote(noteId);
            onDelete();
        }
    };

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

    if (loading) {
        return <Loading />;
    }

    if (!note) {
        return (
            <div className="container">
                <div className="empty-state">
                    {locale === 'id' ? 'Catatan tidak ditemukan' : 'Note not found'}
                </div>
                <button className="submit-button" onClick={onBack} style={{ marginTop: '1rem' }}>
                    {t.back}
                </button>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="detail-container">
                <button
                    className="nav-button"
                    onClick={onBack}
                    style={{ marginBottom: '2rem' }}
                >
                    {t.back}
                </button>

                {note.archived && (
                    <div style={{
                        backgroundColor: 'var(--info-color)',
                        color: 'white',
                        padding: '0.5rem',
                        borderRadius: '4px',
                        marginBottom: '1rem',
                        textAlign: 'center'
                    }}>
                        {t.archived}
                    </div>
                )}

                <h1 className="detail-title">{note.title}</h1>
                <div className="detail-body">
                    {note.body.split('\n').map((paragraph, index) => (
                        <p key={index} style={{ marginBottom: '1rem' }}>
                            {paragraph}
                        </p>
                    ))}
                </div>

                <div className="detail-meta">
                    <span>{t.created}: {formatDate(note.createdAt)}</span>
                    <div className="note-actions">
                        <button
                            className="action-button archive-button"
                            onClick={handleArchive}
                        >
                            {note.archived ? t.unarchive : t.archive}
                        </button>
                        <button
                            className="action-button delete-button"
                            onClick={handleDelete}
                        >
                            {t.delete}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NoteDetail;
