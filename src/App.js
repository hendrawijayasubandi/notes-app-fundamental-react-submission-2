import React, { useState, useEffect, useContext } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { LocaleProvider, useLocale } from './contexts/LocaleContext';
import Header from './components/Layout/Header';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Archive from './pages/Archive';
import NoteDetail from './pages/NoteDetail';
import { getAccessToken, getUserLogged } from './utils/network-data';
import './styles/themes.css';

function AppContent() {
  const [authedUser, setAuthedUser] = useState(null);
  const [page, setPage] = useState('login');
  const [initializing, setInitializing] = useState(true);
  const [selectedNoteId, setSelectedNoteId] = useState(null);

  const { theme } = useTheme();
  const { locale } = useLocale();

  useEffect(() => {
    const checkAuth = async () => {
      const token = getAccessToken();
      if (token) {
        const { error, data } = await getUserLogged();
        if (!error) {
          setAuthedUser(data);
          setPage('home');
        }
      }
      setInitializing(false);
    };

    checkAuth();
  }, []);

  const onLogin = async () => {
    const { error, data } = await getUserLogged();
    if (!error) {
      setAuthedUser(data);
      setPage('home');
    }
  };

  const onLogout = () => {
    setAuthedUser(null);
    setPage('login');
  };

  const onRegisterSuccess = () => {
    setPage('login');
  };

  const onNavigateToRegister = () => {
    setPage('register');
  };

  const onNavigateToLogin = () => {
    setPage('login');
  };

  const onNavigateToArchive = () => {
    setPage('archive');
  };

  const onNavigateToHome = () => {
    setPage('home');
  };

  const onNoteDetail = (noteId) => {
    setSelectedNoteId(noteId);
    setPage('detail');
  };

  const onBackFromDetail = () => {
    setSelectedNoteId(null);
    setPage('home');
  };

  const onDeleteFromDetail = () => {
    setSelectedNoteId(null);
    setPage('home');
  };

  const renderPage = () => {
    if (initializing) {
      return (
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      );
    }

    if (!authedUser) {
      switch (page) {
        case 'login':
          return (
            <Login
              onLogin={onLogin}
              onNavigateToRegister={onNavigateToRegister}
            />
          );
        case 'register':
          return (
            <Register
              onRegisterSuccess={onRegisterSuccess}
              onNavigateToLogin={onNavigateToLogin}
            />
          );
        default:
          return (
            <Login
              onLogin={onLogin}
              onNavigateToRegister={onNavigateToRegister}
            />
          );
      }
    }

    switch (page) {
      case 'home':
        return <Home onNoteDetail={onNoteDetail} />;
      case 'archive':
        return <Archive onNoteDetail={onNoteDetail} />;
      case 'detail':
        return (
          <NoteDetail
            noteId={selectedNoteId}
            onBack={onBackFromDetail}
            onDelete={onDeleteFromDetail}
          />
        );
      default:
        return <Home onNoteDetail={onNoteDetail} />;
    }
  };

  return (
    <div className="app" data-theme={theme}>
      <Header
        user={authedUser}
        onLogout={onLogout}
        onLogin={onLogin}
      />
      <main>
        {authedUser && (
          <nav style={{
            backgroundColor: 'var(--card-bg)',
            padding: '1rem 0',
            borderBottom: '1px solid var(--border-color)'
          }}>
            <div className="container" style={{ display: 'flex', gap: '1rem' }}>
              <button
                className={`nav-button ${page === 'home' ? 'active' : ''}`}
                onClick={onNavigateToHome}
                style={{
                  backgroundColor: page === 'home' ? 'var(--primary-color)' : 'transparent',
                  color: page === 'home' ? 'white' : 'var(--primary-color)'
                }}
              >
                {locale === 'id' ? 'Catatan' : 'Notes'}
              </button>
              <button
                className={`nav-button ${page === 'archive' ? 'active' : ''}`}
                onClick={onNavigateToArchive}
                style={{
                  backgroundColor: page === 'archive' ? 'var(--primary-color)' : 'transparent',
                  color: page === 'archive' ? 'white' : 'var(--primary-color)'
                }}
              >
                {locale === 'id' ? 'Arsip' : 'Archive'}
              </button>
            </div>
          </nav>
        )}
        {renderPage()}
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <AppContent />
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
