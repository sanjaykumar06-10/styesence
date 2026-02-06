'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaUser, FaTshirt, FaBookmark, FaCog } from 'react-icons/fa';
import styles from './Sidebar.module.css';

const menuItems = [
    { icon: <FaHome />, label: 'Home', path: '/dashboard' },
    { icon: <FaUser />, label: 'My Style Profile', path: '/dashboard/profile' },
    { icon: <FaTshirt />, label: 'Recommendations', path: '/dashboard/recommendations' },
    { icon: <FaBookmark />, label: 'Saved Outfits', path: '/dashboard/saved' },
    { icon: <FaCog />, label: 'Settings', path: '/dashboard/settings' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>StyleAI</div>

            <nav className={styles.nav}>
                {menuItems.map((item) => (
                    <Link key={item.path} href={item.path}>
                        <div className={`${styles.navItem} ${pathname === item.path ? styles.active : ''}`}>
                            {item.icon}
                            <span>{item.label}</span>
                        </div>
                    </Link>
                ))}
            </nav>

            <div className={styles.quickRecs}>
                <div className={styles.recTitle}>Quick Picks</div>
                <span className={styles.recTag}>Try Earthy Tones</span>
                <span className={styles.recTag}>Formal Essentials</span>
            </div>
        </aside>
    );
}
