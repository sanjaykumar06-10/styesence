'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { styleOptions } from '@/lib/styleData';
import styles from './style.module.css';

interface Props {
    params: {
        id: string;
    }
}

export default function StyleDetails({ params }: Props) {
    const router = useRouter();
    const style = styleOptions.find(opt => opt.id === params.id);

    if (!style) {
        return <div className="p-10 text-white text-center">Style not found</div>;
    }

    return (
        <div className={styles.detailsContainer}>
            <div className={styles.gridContent}>

                {/* Left Side: Hero Image */}
                <motion.div
                    className={styles.imageSection}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <button onClick={() => router.back()} className={styles.backButton}>
                        ← Back to Dashboard
                    </button>
                    <img src={style.imageUrl} alt={style.name} className={styles.heroImage} />
                </motion.div>

                {/* Right Side: Information */}
                <motion.div
                    className={styles.infoSection}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className={styles.header}>
                        <div>
                            <div className={styles.variationTitle}>{style.variation}</div>
                            <h1 className={styles.mainTitle}>{style.name}</h1>
                        </div>
                        <div className={styles.matchBadge}>
                            {style.matchScore}% Match
                        </div>
                    </div>

                    <p className={styles.description}>{style.description}</p>

                    <div>
                        <h4 className={styles.sectionTitle}>Best Occasions</h4>
                        <div className={styles.tagGroup}>
                            {style.tags.map(tag => (
                                <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className={styles.sectionTitle}>Color Palette</h4>
                        <div className={styles.swatches}>
                            {style.palette.map((color, i) => (
                                <div key={i} className={styles.colorItem}>
                                    <div className={styles.bigSwatch} style={{ backgroundColor: color }} />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className={styles.sectionTitle}>Styling Tips</h4>
                        <ul className={styles.tipsList}>
                            {style.tips.map((tip, i) => (
                                <li key={i}>{tip}</li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.actionButtons}>
                        <button className={styles.btnPrimary}>Save This Look</button>
                        <button className={styles.btnSecondary} onClick={() => router.push('/dashboard')}>
                            Try Another Style
                        </button>
                    </div>

                </motion.div>
            </div>
        </div>
    );
}
