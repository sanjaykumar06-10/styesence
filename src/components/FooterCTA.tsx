'use client';

import Link from 'next/link';

export default function FooterCTA() {
    return (
        <section style={{
            padding: '8rem 2rem',
            background: 'linear-gradient(to bottom, var(--bg-black), #1a0529)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <h2 style={{
                fontSize: '4rem',
                fontWeight: 800,
                marginBottom: '2rem',
                background: 'linear-gradient(to right, white, var(--accent-neon-purple))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Let AI Redefine<br />Your Fashion.
            </h2>

            <Link href="/auth">
                <button style={{
                    padding: '1.2rem 3rem',
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    background: 'var(--accent-neon-purple)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    boxShadow: '0 0 30px rgba(176, 38, 255, 0.4)',
                    transition: 'transform 0.3s'
                }}>
                    Start Your Style Journey
                </button>
            </Link>
        </section>
    );
}
