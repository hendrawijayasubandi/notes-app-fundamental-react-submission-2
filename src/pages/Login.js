import React, { useState } from 'react';
import useInput from '../hooks/useInput';
import Input from '../components/Common/Input';
import { useLocale } from '../contexts/LocaleContext';
import { login, putAccessToken } from '../utils/network-data';

const Login = ({ onLogin, onNavigateToRegister }) => {
    const [email, onEmailChange] = useInput('');
    const [password, onPasswordChange] = useInput('');
    const [loading, setLoading] = useState(false);
    const { locale } = useLocale();

    const translations = {
        id: {
            title: 'Masuk ke NotesApp',
            email: 'Email',
            password: 'Password',
            placeholderEmail: 'Masukkan email Anda...',
            placeholderPassword: 'Masukkan password Anda...',
            submit: 'Masuk',
            submitting: 'Memproses...',
            registerPrompt: 'Belum punya akun?',
            registerLink: 'Daftar di sini',
            error: 'Login gagal. Periksa email dan password Anda.'
        },
        en: {
            title: 'Login to NotesApp',
            email: 'Email',
            password: 'Password',
            placeholderEmail: 'Enter your email...',
            placeholderPassword: 'Enter your password...',
            submit: 'Login',
            submitting: 'Processing...',
            registerPrompt: "Don't have an account?",
            registerLink: 'Register here',
            error: 'Login failed. Please check your email and password.'
        }
    };

    const t = translations[locale];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const { error, data } = await login({ email, password });

        if (!error && data) {
            putAccessToken(data.accessToken);
            onLogin();
        } else {
            alert(t.error);
        }

        setLoading(false);
    };

    return (
        <div className="form-container">
            <h2 className="form-title">{t.title}</h2>
            <form onSubmit={handleSubmit}>
                <Input
                    label={t.email}
                    type="email"
                    value={email}
                    onChange={onEmailChange}
                    placeholder={t.placeholderEmail}
                    required
                />
                <Input
                    label={t.password}
                    type="password"
                    value={password}
                    onChange={onPasswordChange}
                    placeholder={t.placeholderPassword}
                    required
                />
                <button
                    type="submit"
                    className="submit-button"
                    disabled={loading || !email || !password}
                >
                    {loading ? t.submitting : t.submit}
                </button>
            </form>
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <p>
                    {t.registerPrompt}{' '}
                    <button
                        type="button"
                        onClick={onNavigateToRegister}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--primary-color)',
                            cursor: 'pointer',
                            textDecoration: 'underline'
                        }}
                    >
                        {t.registerLink}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Login;
