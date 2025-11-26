import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const LocaleContext = createContext();

export const useLocale = () => {
    const context = useContext(LocaleContext);
    if (!context) {
        throw new Error('useLocale must be used within a LocaleProvider');
    }
    return context;
};

export const LocaleProvider = ({ children }) => {
    const [locale, setLocale] = useLocalStorage('locale', 'id');

    const toggleLocale = () => {
        setLocale(prevLocale => prevLocale === 'id' ? 'en' : 'id');
    };

    const value = {
        locale,
        toggleLocale,
    };

    return (
        <LocaleContext.Provider value={value}>
            {children}
        </LocaleContext.Provider>
    );
};
