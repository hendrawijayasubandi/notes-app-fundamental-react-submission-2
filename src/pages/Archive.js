import React, { useState, useEffect } from 'react';
import NoteList from '../components/Note/NoteList';
import Loading from '../components/Layout/Loading';
import { useLocale } from '../contexts/LocaleContext';
import {
    getArchivedNotes,
    unarchiveNote,
    deleteNote
} from '../utils/network-data';

const Archive = ({ onNoteDetail }) => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const { locale } = useLocale();

    const translations = {
        id: {
            title: 'Catatan Diarsipkan',
            empty: 'Tidak ada catatan yang diarsipkan'
        },
        en: {
            title: 'Archived Notes',
            empty: 'No archived notes'
        }
    };

    const t = translations[locale];

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        setLoading(true);
        const { error, data } = await getArchivedNotes();
        if (!error) {
            setNotes(data);
        }
        setLoading(false);
    };

    const handleUnarchiveNote = async (noteId) => {
        const { error } = await unarchiveNote(noteId);
        if (!error) {
            await fetchNotes();
        }
    };

    const handleDeleteNote = async (noteId) => {
        if (window.confirm(
            locale === 'id'
                ? 'Apakah Anda yakin ingin menghapus catatan ini?'
                : 'Are you sure you want to delete this note?'
        )) {
            const { error } = await deleteNote(noteId);
            if (!error) {
                await fetchNotes();
            }
        }
    };

    const handleNoteDetail = (noteId) => {
        onNoteDetail(noteId);
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <div className="container">
            <h1 className="archive-header">{t.title}</h1>
            <NoteList
                notes={notes}
                onArchive={handleUnarchiveNote}
                onDelete={handleDeleteNote}
                onDetail={handleNoteDetail}
            />
        </div>
    );
};

export default Archive;
