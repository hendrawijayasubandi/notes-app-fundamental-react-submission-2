import React from 'react';
import NoteCard from './NoteCard';
import { useLocale } from '../../contexts/LocaleContext';

const NoteList = ({ notes, onArchive, onDelete, onDetail }) => {
    const { locale } = useLocale();

    const translations = {
        id: {
            empty: 'Tidak ada catatan',
            emptyArchive: 'Tidak ada catatan yang diarsipkan'
        },
        en: {
            empty: 'No notes available',
            emptyArchive: 'No archived notes'
        }
    };

    const t = translations[locale];

    if (notes.length === 0) {
        return (
            <div className="empty-state">
                {notes.some(note => note.archived) ? t.emptyArchive : t.empty}
            </div>
        );
    }

    return (
        <div className="notes-grid">
            {notes.map((note) => (
                <NoteCard
                    key={note.id}
                    note={note}
                    onArchive={onArchive}
                    onDelete={onDelete}
                    onDetail={onDetail}
                />
            ))}
        </div>
    );
};

export default NoteList;
