'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { StyleOption } from '@/lib/styleData';
import styles from './StyleCard.module.css';

interface StyleCardProps {
    styleOption: StyleOption;
    index: number;
}

export default function StyleCard({ styleOption, index }: StyleCardProps) {
    return (
        <Link href={`/dashboard/style/${styleOption.id}`}>
            <motion.div
                className={styles.cardContainer}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
            >
                <div className={styles.cardImage} style={{ backgroundImage: `url(${styleOption.imageUrl})` }}>
                    <div className={styles.matchBadge}>
                        {styleOption.matchScore}% Match
                    </div>

                    <div className={styles.overlay}>
                        <div className={styles.subtitle}>{styleOption.variation}</div>
                        <h3 className={styles.title}>{styleOption.name}</h3>

                        <div className={styles.tags}>
                            {styleOption.tags.slice(0, 3).map(tag => (
                                <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                        </div>

                        <div className={styles.palette}>
                            {styleOption.palette.map((color, i) => (
                                <div key={i} className={styles.swatch} style={{ backgroundColor: color }} />
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
