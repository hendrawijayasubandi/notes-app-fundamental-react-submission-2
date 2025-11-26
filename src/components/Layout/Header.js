import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useLocale } from '../../contexts/LocaleContext';
import { getAccessToken, putAccessToken } from '../../utils/network-data';

const Header = ({ user, onLogout, onLogin }) => {
    const { theme, toggleTheme } = useTheme();
    const { locale, toggleLocale } = useLocale();

    const handleLogout = () => {
        putAccessToken('');
        onLogout();
    };

    const translations = {
        id: {
            notes: 'Catatan',
            archive: 'Arsip',
            login: 'Masuk',
            logout: 'Keluar',
            welcome: 'Halo',
            theme: 'Tema',
            language: 'Bahasa'
        },
        en: {
            notes: 'Notes',
            archive: 'Archive',
            login: 'Login',
            logout: 'Logout',
            welcome: 'Welcome',
            theme: 'Theme',
            language: 'Language'
        }
    };

    const t = translations[locale];

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <div className="logo">NotesApp</div>

                    <nav className="nav">
                        {user ? (
                            <>
                                <span>{t.welcome}, {user.name}!</span>
                                <button className="nav-button" onClick={toggleTheme}>
                                    {t.theme} ({theme})
                                </button>
                                <button className="nav-button" onClick={toggleLocale}>
                                    {t.language} ({locale.toUpperCase()})
                                </button>
                                <button className="nav-button" onClick={handleLogout}>
                                    {t.logout}
                                </button>
                            </>
                        ) : (
                            <>
                                <button className="nav-button" onClick={toggleTheme}>
                                    {t.theme} ({theme})
                                </button>
                                <button className="nav-button" onClick={toggleLocale}>
                                    {t.language} ({locale.toUpperCase()})
                                </button>
                            </>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
