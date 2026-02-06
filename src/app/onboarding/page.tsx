'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '@/context/UserContext';
import styles from './onboarding.module.css';

const steps = [
    { id: 1, title: "About You" },
    { id: 2, title: "Your Look" },
    { id: 3, title: "Style Vibe" }
];

export default function Onboarding() {
    const router = useRouter();
    const { updateProfile } = useUser();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        gender: '',
        age: '',
        skinTone: '',
        bodyType: '',
        styleVibe: [] as string[]
    });

    const handleNext = async () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        } else {
            // Finish
            await updateProfile({
                gender: formData.gender,
                age: parseInt(formData.age) || 0,
                skin_tone: formData.skinTone,
                body_type: formData.bodyType,
                style_vibe: formData.styleVibe
            });
            router.push('/dashboard');
        }
    };

    const updateField = (field: string, value: any) => {
        setFormData({ ...formData, [field]: value });
    };

    const toggleVibe = (vibe: string) => {
        const vibes = formData.styleVibe.includes(vibe)
            ? formData.styleVibe.filter(v => v !== vibe)
            : [...formData.styleVibe, vibe];
        updateField('styleVibe', vibes);
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${(currentStep / 3) * 100}%` }}></div>
                </div>

                <AnimatePresence mode="wait">
                    {currentStep === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className={styles.stepContent}
                        >
                            <h2 className={styles.heading}>Tell us about yourself</h2>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Gender</label>
                                <div className={styles.options}>
                                    {['Male', 'Female', 'Non-binary', 'Other'].map(opt => (
                                        <button
                                            key={opt}
                                            className={`${styles.optionBtn} ${formData.gender === opt ? styles.active : ''}`}
                                            onClick={() => updateField('gender', opt)}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Age</label>
                                <input
                                    type="number"
                                    className={styles.input}
                                    placeholder="e.g. 24"
                                    value={formData.age}
                                    onChange={(e) => updateField('age', e.target.value)}
                                />
                            </div>
                        </motion.div>
                    )}

                    {currentStep === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className={styles.stepContent}
                        >
                            <h2 className={styles.heading}>Your Appearance</h2>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Skin Tone</label>
                                <div className={styles.colorOptions}>
                                    {[
                                        { label: 'Light', color: '#f5d0b0' },
                                        { label: 'Medium', color: '#d1a075' },
                                        { label: 'Dark', color: '#5c3a21' }
                                    ].map(tone => (
                                        <button
                                            key={tone.label}
                                            className={`${styles.colorBtn} ${formData.skinTone === tone.label ? styles.activeColor : ''}`}
                                            style={{ backgroundColor: tone.color }}
                                            onClick={() => updateField('skinTone', tone.label)}
                                            title={tone.label}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Body Type (Optional)</label>
                                <select
                                    className={styles.select}
                                    value={formData.bodyType}
                                    onChange={(e) => updateField('bodyType', e.target.value)}
                                >
                                    <option value="">Select body type</option>
                                    <option value="Hourglass">Hourglass</option>
                                    <option value="Rectangle">Rectangle</option>
                                    <option value="Triangle">Triangle</option>
                                    <option value="Inverted Triangle">Inverted Triangle</option>
                                    <option value="Round">Round</option>
                                </select>
                            </div>
                        </motion.div>
                    )}

                    {currentStep === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className={styles.stepContent}
                        >
                            <h2 className={styles.heading}>What's your vibe?</h2>
                            <div className={styles.vibeGrid}>
                                {['Casual', 'Streetwear', 'Formal', 'Sporty', 'Traditional', 'Vintage', 'Minimalist', 'Boho'].map(vibe => (
                                    <button
                                        key={vibe}
                                        className={`${styles.vibeBtn} ${formData.styleVibe.includes(vibe) ? styles.activeVibe : ''}`}
                                        onClick={() => toggleVibe(vibe)}
                                    >
                                        {vibe}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <button className={styles.nextBtn} onClick={handleNext}>
                    {currentStep === 3 ? 'Finish Profile' : 'Next'}
                </button>
            </div>
        </div>
    );
}
