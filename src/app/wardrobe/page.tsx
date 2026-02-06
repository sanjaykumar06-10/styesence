'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { IoArrowBack, IoAdd, IoShirtOutline } from 'react-icons/io5';
import styles from './wardrobe.module.css';
import { mockWardrobe, WardrobeItem } from '@/lib/userDataMock';

const CATEGORIES = ['All', 'Shirt', 'Pant', 'Dress', 'Shoes', 'Accessory', 'Jacket'];

export default function WardrobePage() {
    const router = useRouter();
    const [filter, setFilter] = useState('All');
    const [items, setItems] = useState<WardrobeItem[]>(mockWardrobe);

    const filteredItems = filter === 'All'
        ? items
        : items.filter(item => item.category.toLowerCase() === filter.toLowerCase());

    return (
        <div className={styles.wardrobeContainer}>
            <header className={styles.header}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <button onClick={() => router.push('/dashboard')} className={styles.backBtn}>
                        <IoArrowBack /> Back
                    </button>
                    <h1 className={styles.title}>Digital Wardrobe</h1>
                </div>
                <div className={styles.stats}>
                    <div className={styles.statItem}>
                        <IoShirtOutline />
                        <span className={styles.statValue}>{items.length}</span> Items
                    </div>
                </div>
            </header>

            <div className={styles.filterBar}>
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
                        onClick={() => setFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <motion.div
                className={styles.grid}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {filteredItems.map((item) => (
                    <motion.div
                        key={item.id}
                        className={styles.itemCard}
                        layout
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        whileHover={{ y: -5 }}
                    >
                        <div className={styles.imageContainer}>
                            <img src={item.imageUrl} alt={item.name} className={styles.itemImage} />
                        </div>
                        <div className={styles.itemInfo}>
                            <div className={styles.itemName}>{item.name}</div>
                            <div className={styles.itemMeta}>
                                <span style={{ textTransform: 'capitalize' }}>{item.category}</span>
                                <div style={{ display: 'flex', gap: '5px' }}>
                                    {item.tags.slice(0, 1).map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <button className={styles.addBtn} title="Add Item">
                <IoAdd />
            </button>
        </div>
    );
}
