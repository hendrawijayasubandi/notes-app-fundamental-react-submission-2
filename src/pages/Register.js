import React, { useState } from 'react';
import useInput from '../hooks/useInput';
import Input from '../components/Common/Input';
import { useLocale } from '../contexts/LocaleContext';
import { register } from '../utils/network-data';

const Register = ({ onRegisterSuccess, onNavigateToLogin }) => {
    const [name, onNameChange] = useInput('');
    const [email, onEmailChange] = useInput('');
    const [password, onPasswordChange] = useInput('');
    const [confirmPassword, onConfirmPasswordChange] = useInput('');
    const [loading, setLoading] = useState(false);
    const { locale } = useLocale();

    const translations = {
        id: {
            title: 'Daftar Akun Baru',
            name: 'Nama',
            email: 'Email',
            password: 'Password',
            confirmPassword: 'Konfirmasi Password',
            placeholderName: 'Masukkan nama lengkap...',
            placeholderEmail: 'Masukkan email Anda...',
            placeholderPassword: 'Masukkan password (min. 6 karakter)...',
            placeholderConfirmPassword: 'Konfirmasi password Anda...',
            submit: 'Daftar',
            submitting: 'Memproses...',
            loginPrompt: 'Sudah punya akun?',
            loginLink: 'Masuk di sini',
            passwordMismatch: 'Password dan konfirmasi password tidak cocok',
            success: 'Pendaftaran berhasil! Silakan login.'
        },
        en: {
            title: 'Register New Account',
            name: 'Name',
            email: 'Email',
            password: 'Password',
            confirmPassword: 'Confirm Password',
            placeholderName: 'Enter your full name...',
            placeholderEmail: 'Enter your email...',
            placeholderPassword: 'Enter password (min. 6 characters)...',
            placeholderConfirmPassword: 'Confirm your password...',
            submit: 'Register',
            submitting: 'Processing...',
            loginPrompt: 'Already have an account?',
            loginLink: 'Login here',
            passwordMismatch: 'Password and confirmation do not match',
            success: 'Registration successful! Please login.'
        }
    };

    const t = translations[locale];

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert(t.passwordMismatch);
            return;
        }

        if (password.length < 6) {
            alert(locale === 'id'
                ? 'Password harus minimal 6 karakter'
                : 'Password must be at least 6 characters'
            );
            return;
        }

        setLoading(true);

        const { error } = await register({ name, email, password });

        if (!error) {
            alert(t.success);
            onRegisterSuccess();
        }

        setLoading(false);
    };

    return (
        <div className="form-container">
            <h2 className="form-title">{t.title}</h2>
            <form onSubmit={handleSubmit}>
                <Input
                    label={t.name}
                    value={name}
                    onChange={onNameChange}
                    placeholder={t.placeholderName}
                    required
                />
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
                <Input
                    label={t.confirmPassword}
                    type="password"
                    value={confirmPassword}
                    onChange={onConfirmPasswordChange}
                    placeholder={t.placeholderConfirmPassword}
                    required
                />
                <button
                    type="submit"
                    className="submit-button"
                    disabled={loading || !name || !email || !password || !confirmPassword}
                >
                    {loading ? t.submitting : t.submit}
                </button>
            </form>
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <p>
                    {t.loginPrompt}{' '}
                    <button
                        type="button"
                        onClick={onNavigateToLogin}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--primary-color)',
                            cursor: 'pointer',
                            textDecoration: 'underline'
                        }}
                    >
                        {t.loginLink}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Register;
