'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import styles from './auth.module.css';

import Spline from '@splinetool/react-spline';

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // TEST MODE: Bypass Supabase Auth for random credentials
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        if (!isLogin) {
            router.push('/onboarding');
        } else {
            router.push('/dashboard');
        }

        /* 
        // Real Auth Logic (Disabled for Testing)
        let result;
        if (isLogin) {
            result = await supabase.auth.signInWithPassword({ email, password });
        } else {
            result = await supabase.auth.signUp({ email, password });
        }

        if (result.error) {
            setError(result.error.message);
            setLoading(false);
        } else {
            if (!isLogin) router.push('/onboarding');
            else router.push('/dashboard');
        } 
        */
    };

    return (
        <div className={styles.authContainer}>
            {/* Left Panel: 3D Spline Scene */}
            <div className={styles.leftPanel}>
                <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                    <Spline scene="https://prod.spline.design/CcEHrJIwXt1bTsKh/scene.splinecode" />
                    {/* Hide watermark if needed */}
                    <div style={{
                        position: 'absolute',
                        bottom: '10px',
                        right: '10px',
                        width: '160px',
                        height: '60px',
                        backgroundColor: '#000000',
                        zIndex: 100,
                        pointerEvents: 'none',
                    }} />
                </div>
            </div>

            {/* Right Panel: Auth Form */}
            <div className={styles.rightPanel}>
                <div className={styles.authCard}>
                    <h2 className={styles.title}>{isLogin ? 'Welcome Back' : 'Join StyleAI'}</h2>
                    <p style={{ textAlign: 'center', color: '#888', marginBottom: '2rem' }}>
                        {isLogin ? 'Please fill your details to sign in.' : 'Create an account to get started.'}
                    </p>

                    {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Email Address</label>
                            <input
                                type="email"
                                className={styles.input}
                                placeholder="hello@example.com"
                                required
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>Password</label>
                            <input
                                type="password"
                                className={styles.input}
                                placeholder="••••••••"
                                required
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={loading}>
                            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
                        </button>
                    </form>

                    <div className={styles.divider}>Or continue with</div>

                    <div className={styles.socialLogin}>
                        <button className={styles.socialBtn}>G</button>
                        <button className={styles.socialBtn}>A</button>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '2rem', color: '#a3a3a3' }}>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            style={{ background: 'none', border: 'none', color: 'var(--accent-electric-blue)', cursor: 'pointer', fontWeight: 600 }}
                        >
                            {isLogin ? 'Sign Up' : 'Login'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
