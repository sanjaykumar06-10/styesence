'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './PreviewSection.module.css';

const previews = [
    {
        image: 'https://placehold.co/400x600/101010/FFF?text=Neon+Night',
        title: 'Cyberpunk Chic',
        match: '98%',
        tags: ['Party', 'Bold']
    },
    {
        image: 'https://placehold.co/400x600/151515/FFF?text=Office+Sleek',
        title: 'Modern Executive',
        match: '95%',
        tags: ['Office', 'Minimal']
    },
    {
        image: 'https://placehold.co/400x600/050505/FFF?text=Urban+Flow',
        title: 'Street Essence',
        match: '92%',
        tags: ['Casual', 'Streetwear']
    }
];

export default function PreviewSection() {
    return (
        <section className={styles.container}>
            <div className={styles.header}>
                <h2>Curated For You</h2>
                <p>A glimpse of what AI can design.</p>
            </div>

            <div className={styles.grid}>
                {previews.map((item, index) => (
                    <motion.div
                        key={index}
                        className={styles.card}
                        style={{ backgroundImage: `url(${item.image})` }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className={styles.matchBadge}>{item.match} Match</div>
                        <div className={styles.overlay}>
                            <h3 className={styles.title}>{item.title}</h3>
                            <div className={styles.tags}>
                                {item.tags.map(tag => (
                                    <span key={tag} className={styles.tag}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
