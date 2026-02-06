'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './Hero.module.css';
import SplineScene from './SplineScene';

export default function Hero() {
    return (
        <section className={styles.heroContainer}>
            <div className={styles.contentWrapper}>
                {/* Left Column: Text Content */}
                <div className={styles.leftColumn}>
                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        AI That Designs <span className={styles.highlight}>Your Style</span>
                    </motion.h1>

                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Get outfit recommendations based on your body type, skin tone, occasion, and style preferences.
                    </motion.p>

                    <motion.div
                        className={styles.btnGroup}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        <Link href="/auth">
                            <button className={styles.primaryBtn}>Get Started</button>
                        </Link>
                        <button className={styles.secondaryBtn}>Explore Styles</button>
                    </motion.div>
                </div>

                {/* Right Column: 3D Model */}
                <div className={styles.rightColumn}>
                    <div className={styles.splineWrapper}>
                        <SplineScene />
                    </div>
                </div>
            </div>
        </section>
    );
}
