'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMagic, FaUpload, FaTshirt } from 'react-icons/fa';
import { generateRecommendation } from '@/lib/styleEngine';
import { useUser } from '@/context/UserContext';
import { supabase } from '@/lib/supabase';
import styles from '../dashboard.module.css';

export default function Recommendations() {
    const { userProfile } = useUser();
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [form, setForm] = useState({
        occasion: 'Casual',
        style: 'Minimal',
    });

    /* New State for Upload */
    const [uploading, setUploading] = useState(false);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true);
            if (!e.target.files || e.target.files.length === 0) return;

            const file = e.target.files[0];
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { data, error } = await supabase.storage
                .from('outfit-images')
                .upload(filePath, file);

            if (error) throw error;

            // Get Public URL
            const { data: { publicUrl } } = supabase.storage
                .from('outfit-images')
                .getPublicUrl(filePath);

            setUploadedImage(publicUrl);
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Error uploading image. Make sure you are logged in and bucket exists!');
        } finally {
            setUploading(false);
        }
    };

    const saveOutfit = async () => {
        if (!result || !userProfile) return;

        const { error } = await supabase.from('saved_outfits').insert({
            user_id: userProfile.id,
            image_url: result.image,
            title: `${form.occasion} ${form.style}`,
            tags: [form.occasion, form.style],
            palette: result.palette,
            description: result.description
        });

        if (error) {
            console.error('Error saving outfit:', error);
            alert('Failed to save outfit');
        } else {
            alert('Outfit saved to your collection!');
        }
    };

    const generateOutfit = () => {
        setLoading(true);
        setResult(null);

        // Simulate processing time
        setTimeout(() => {
            const rec = generateRecommendation({
                occasion: form.occasion,
                stylePreference: form.style,
                userVibe: userProfile?.style_vibe,
                skinTone: userProfile?.skin_tone
            });
            // Use uploaded image if available (simulating analysis result)
            if (uploadedImage) {
                rec.image = uploadedImage;
                rec.description += " (Based on your uploaded inspiration)";
            }
            setResult(rec);
            setLoading(false);
        }, 1500);
    };

    return (
        <div className={styles.profileContainer}>
            <div className={styles.dashboardHeader}>
                <div className={styles.welcomeText}>
                    <h1>AI Stylist</h1>
                    <p>Generate your perfect look in seconds.</p>
                </div>
            </div>

            {!result && !loading && (
                <motion.div
                    className={styles.profileCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className={styles.profileSection}>
                        <label className={styles.profileLabel}>Occasion</label>
                        <select
                            className={styles.select}
                            style={{ width: '100%', padding: '1rem', marginTop: '0.5rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '12px' }}
                            value={form.occasion}
                            onChange={e => setForm({ ...form, occasion: e.target.value })}
                        >
                            <option>Casual</option>
                            <option>Date Night</option>
                            <option>Office / Work</option>
                            <option>Party</option>
                            <option>Wedding</option>
                        </select>
                    </div>

                    <div className={styles.profileSection}>
                        <label className={styles.profileLabel}>Style Preference</label>
                        <div className={styles.vibeTags} style={{ marginTop: '0.5rem' }}>
                            {['Minimal', 'Bold', 'Vintage', 'Trendy', 'Streetwear'].map(style => (
                                <button
                                    key={style}
                                    onClick={() => setForm({ ...form, style })}
                                    className={styles.tag}
                                    style={{
                                        cursor: 'pointer',
                                        padding: '0.8rem 1.5rem',
                                        background: form.style === style ? 'var(--accent-neon-purple)' : 'rgba(255,255,255,0.05)',
                                        border: 'none',
                                        color: 'white'
                                    }}
                                >
                                    {style}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.profileSection}>
                        <label className={styles.profileLabel}>Upload Inspiration (Optional)</label>
                        <div style={{
                            border: '2px dashed var(--glass-border)',
                            padding: '2rem',
                            borderRadius: '12px',
                            textAlign: 'center',
                            marginTop: '0.5rem',
                            cursor: 'pointer',
                            position: 'relative'
                        }}>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                disabled={uploading}
                                style={{ opacity: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', cursor: 'pointer' }}
                            />
                            <FaUpload size={24} color="var(--text-gray)" />
                            <p style={{ color: 'var(--text-gray)', marginTop: '0.5rem' }}>
                                {uploading ? 'Uploading...' : (uploadedImage ? 'Image Uploaded!' : 'Click to upload dress image')}
                            </p>
                        </div>
                        {uploadedImage && <img src={uploadedImage} alt="Uploaded" style={{ marginTop: '1rem', height: '100px', borderRadius: '8px' }} />}
                    </div>

                    <button
                        onClick={generateOutfit}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            background: 'linear-gradient(90deg, var(--accent-neon-purple), var(--accent-electric-blue))',
                            border: 'none',
                            borderRadius: '12px',
                            color: 'black',
                            fontWeight: 700,
                            fontSize: '1.1rem',
                            cursor: 'pointer',
                            marginTop: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        <FaMagic /> Generate Outfit
                    </button>
                </motion.div>
            )}

            {loading && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px' }}>
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                        <FaTshirt size={50} color="var(--accent-neon-purple)" />
                    </motion.div>
                    <p style={{ marginTop: '1rem', color: 'var(--text-gray)' }}>Analyzing style patterns...</p>
                </div>
            )}

            {result && (
                <motion.div
                    className={styles.profileCard}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '2rem' }}>
                        <div
                            style={{
                                height: '400px',
                                backgroundImage: `url(${result.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '12px',
                                position: 'relative'
                            }}
                        >
                            <div className={styles.matchScore} style={{ top: '1rem', right: '1rem' }}>{result.matchScore}% Match</div>
                        </div>

                        <div>
                            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your Curated Look</h2>
                            <p style={{ color: 'var(--text-gray)', marginBottom: '2rem', lineHeight: '1.6' }}>{result.description}</p>

                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Styling Tips</h3>
                            <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-gray)', marginBottom: '2rem' }}>
                                {result.tips.map((tip: string, i: number) => (
                                    <li key={i} style={{ marginBottom: '0.5rem' }}>{tip}</li>
                                ))}
                            </ul>

                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Color Palette</h3>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                                {result.palette.map((c: string) => (
                                    <div key={c} style={{ width: '40px', height: '40px', borderRadius: '50%', background: c, border: '1px solid rgba(255,255,255,0.2)' }}></div>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                    style={{ flex: 1, padding: '1rem', background: 'var(--text-white)', border: 'none', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}
                                    onClick={() => { setResult(null); setUploadedImage(null); }} // Reset
                                >
                                    Generate New
                                </button>
                                <button
                                    onClick={saveOutfit}
                                    style={{ flex: 1, padding: '1rem', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}
                                >
                                    Save Outfit
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
