'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { IoArrowBack, IoPersonOutline } from 'react-icons/io5';
import styles from './avatar.module.css';
import { mockAvatar } from '@/lib/userDataMock';

export default function AvatarPage() {
    const router = useRouter();
    const [profile, setProfile] = useState(mockAvatar);

    const handleSave = () => {
        // In a real app, this would save to Supabase
        router.push('/dashboard');
    };

    return (
        <div className={styles.avatarContainer}>
            <header className={styles.header}>
                <button onClick={() => router.push('/dashboard')} className={styles.backBtn}>
                    <IoArrowBack />
                </button>
                <h1 className={styles.title}>Avatar Studio</h1>
            </header>

            <div className={styles.content}>
                {/* Visual Preview */}
                <div className={styles.previewArea}>
                    <div className={styles.avatarPlaceholder} style={{
                        transform: `scale(${profile.height / 170})`,
                        width: profile.bodyType === 'athletic' ? '220px' : profile.bodyType === 'rectangle' ? '210px' : '200px'
                    }}>
                        <div className={styles.head} style={{ backgroundColor: profile.skinTone }}></div>
                        <div className={styles.body} style={{
                            width: profile.bodyType === 'pear' ? '120px' : '100px',
                            backgroundColor: '#222'
                        }}></div>

                        <div style={{ position: 'absolute', bottom: '-40px', width: '100%', textAlign: 'center', color: '#888' }}>
                            Avatar Preview
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <div className={styles.controlsArea}>
                    <div className={styles.controlGroup}>
                        <label className={styles.label}>Body Type</label>
                        <div className={styles.optionsGrid}>
                            {['Hourglass', 'Athletic', 'Rectangle', 'Pear'].map(type => (
                                <button
                                    key={type}
                                    className={`${styles.optionBtn} ${profile.bodyType === type.toLowerCase() ? styles.active : ''}`}
                                    onClick={() => setProfile({ ...profile, bodyType: type.toLowerCase() as any })}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.controlGroup}>
                        <label className={styles.label}>Skin Tone</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {['#F5D0B0', '#E0AC69', '#C68642', '#8D5524', '#3E2515'].map(tone => (
                                <div
                                    key={tone}
                                    className={`${styles.colorSwatch} ${profile.skinTone === tone ? styles.active : ''}`}
                                    style={{ backgroundColor: tone }}
                                    onClick={() => setProfile({ ...profile, skinTone: tone })}
                                />
                            ))}
                        </div>
                    </div>

                    <div className={styles.controlGroup}>
                        <label className={styles.label}>Height (cm): {profile.height}</label>
                        <input
                            type="range"
                            min="150"
                            max="200"
                            value={profile.height}
                            onChange={(e) => setProfile({ ...profile, height: parseInt(e.target.value) })}
                            style={{ width: '100%', accentColor: '#b026ff' }}
                        />
                    </div>

                    <div className={styles.controlGroup}>
                        <label className={styles.label}>Gender</label>
                        <div className={styles.optionsGrid}>
                            {['Female', 'Male', 'Non-Binary'].map(g => (
                                <button
                                    key={g}
                                    className={`${styles.optionBtn} ${profile.gender === g.toLowerCase() ? styles.active : ''}`}
                                    onClick={() => setProfile({ ...profile, gender: g.toLowerCase() as any })}
                                >
                                    {g}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button className={styles.saveBtn} onClick={handleSave}>
                        Save Avatar
                    </button>
                </div>
            </div>
        </div>
    );
}
