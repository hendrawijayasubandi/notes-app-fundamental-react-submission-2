import React, { useState, useEffect } from 'react';
import NoteForm from '../components/Note/NoteForm';
import NoteList from '../components/Note/NoteList';
import Loading from '../components/Layout/Loading';
import { useLocale } from '../contexts/LocaleContext';
import {
    getActiveNotes,
    addNote,
    archiveNote,
    deleteNote
} from '../utils/network-data';

const Home = ({ onNoteDetail }) => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addingNote, setAddingNote] = useState(false);
    const { locale } = useLocale();

    const translations = {
        id: {
            title: 'Catatan Aktif',
            addNote: 'Tambah Catatan'
        },
        en: {
            title: 'Active Notes',
            addNote: 'Add Note'
        }
    };

    const t = translations[locale];

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        setLoading(true);
        const { error, data } = await getActiveNotes();
        if (!error) {
            setNotes(data);
        }
        setLoading(false);
    };

    const handleAddNote = async (noteData) => {
        setAddingNote(true);
        const { error } = await addNote(noteData);
        if (!error) {
            await fetchNotes();
        }
        setAddingNote(false);
    };

    const handleArchiveNote = async (noteId) => {
        const { error } = await archiveNote(noteId);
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
            <h1 className="form-title" style={{ textAlign: 'center', marginTop: '2rem' }}>
                {t.title}
            </h1>
            <NoteForm onSubmit={handleAddNote} loading={addingNote} />
            <NoteList
                notes={notes}
                onArchive={handleArchiveNote}
                onDelete={handleDeleteNote}
                onDetail={handleNoteDetail}
            />
        </div>
    );
};

export default Home;
