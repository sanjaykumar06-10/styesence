'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaCamera, FaUserAstronaut, FaCommentDots } from 'react-icons/fa';
import styles from './Features.module.css';

const features = [
    {
        icon: <FaRobot />,
        title: 'AI Outfit Recommender',
        desc: 'Get personalized outfit suggestions tailored to your unique body type and style.'
    },
    {
        icon: <FaCamera />,
        title: 'Style Detection',
        desc: 'Upload a photo and let our AI analyze the patterns, colors, and aesthetics.'
    },
    {
        icon: <FaUserAstronaut />,
        title: 'Style Dashboard',
        desc: 'Track your fashion evolution and save your favorite looks in one place.'
    },
    {
        icon: <FaCommentDots />,
        title: 'Fashion Chatbot',
        desc: 'Chat with our smart assistant for instant style advice and outfit planning.'
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Features() {
    return (
        <section className={styles.featuresContainer}>
            <motion.h2
                className={styles.sectionTitle}
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                Futuristic Features
            </motion.h2>

            <motion.div
                className={styles.grid}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {features.map((feature, index) => (
                    <motion.div key={index} className={styles.featureCard} variants={itemVariants}>
                        <div className={styles.cardIcon}>{feature.icon}</div>
                        <h3 className={styles.cardTitle}>{feature.title}</h3>
                        <p className={styles.cardDescription}>{feature.desc}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
