'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaUserEdit, FaCloudUploadAlt, FaMagic } from 'react-icons/fa';
import styles from './HowItWorks.module.css';

const steps = [
    {
        num: '01',
        icon: <FaUserEdit />,
        title: 'Create Profile',
        desc: 'Tell us your style vibe, skin tone, and body type to personalize the AI.'
    },
    {
        num: '02',
        icon: <FaCloudUploadAlt />,
        title: 'Upload & Choose',
        desc: 'Upload a dress image or select an occasion (Party, Work, Casual).'
    },
    {
        num: '03',
        icon: <FaMagic />,
        title: 'Get AI Styling',
        desc: 'Receive a complete look with color palette, accessories, and styling tips.'
    }
];

export default function HowItWorks() {
    return (
        <section className={styles.container}>
            <motion.h2
                className={styles.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                How It Works
            </motion.h2>

            <div className={styles.stepsWrapper}>
                {steps.map((step, i) => (
                    <motion.div
                        key={i}
                        className={styles.stepCard}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                    >
                        <div className={styles.stepNumber}>{step.num}</div>
                        <div className={styles.iconContainer}>{step.icon}</div>
                        <h3 className={styles.stepTitle}>{step.title}</h3>
                        <p className={styles.stepDesc}>{step.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
