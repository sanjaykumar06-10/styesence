'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { IoSend, IoImageOutline, IoArrowBack } from 'react-icons/io5';
import styles from './studio.module.css';
import { Message, processChat } from '@/lib/mockChatLogic';

export default function StudioPage() {
    const router = useRouter();
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', role: 'assistant', content: "Hello! I'm your AI Stylist. Describe your occasion or ask for outfit ideas." }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Process AI response
        const response = await processChat(userMsg.content);

        const aiMsg: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: response.text,
            styleCard: response.card
        };

        setIsTyping(false);
        setMessages(prev => [...prev, aiMsg]);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className={styles.studioContainer}>
            {/* Header */}
            <header className={styles.header}>
                <div style={{ position: 'absolute', left: '20px', top: '20px' }}>
                    <button onClick={() => router.push('/dashboard')} className={styles.iconBtn}>
                        <IoArrowBack />
                    </button>
                </div>
                <h1 className={styles.title}>AI Style Studio</h1>
                <p className={styles.subtitle}>Your personal fashion assistant</p>
            </header>

            {/* Chat Area */}
            <div className={styles.chatArea} ref={scrollRef}>
                <AnimatePresence>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            className={`${styles.messageRow} ${msg.role === 'user' ? styles.userRow : styles.aiRow}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className={`${styles.bubble} ${msg.role === 'user' ? styles.userBubble : styles.aiBubble}`}>
                                <p>{msg.content}</p>

                                {/* AI Style Card Attachment */}
                                {msg.styleCard && (
                                    <motion.div
                                        className={styles.aiCard}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.2 }}
                                    >
                                        <img src={msg.styleCard.imageUrl} alt={msg.styleCard.name} className={styles.cardImage} />
                                        <div className={styles.cardContent}>
                                            <div className={styles.cardTitle}>{msg.styleCard.name}</div>
                                            <div style={{ fontSize: '0.9rem', color: '#aaa', marginBottom: '0.5rem' }}>
                                                {msg.styleCard.variation}
                                            </div>
                                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                                <span style={{
                                                    background: 'rgba(176, 38, 255, 0.2)',
                                                    color: '#d08aff',
                                                    padding: '2px 8px',
                                                    borderRadius: '8px',
                                                    fontSize: '0.8rem'
                                                }}>
                                                    {msg.styleCard.matchScore}% Match
                                                </span>
                                            </div>
                                            <div className={styles.cardSwatches}>
                                                {msg.styleCard.palette.map((c, i) => (
                                                    <div key={i} className={styles.cardSwatch} style={{ backgroundColor: c }} />
                                                ))}
                                            </div>
                                            <button className={styles.cardBtn} onClick={() => router.push(`/dashboard/style/${msg.styleCard!.id}`)}>
                                                View Full Details
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                    {isTyping && (
                        <motion.div
                            className={`${styles.messageRow} ${styles.aiRow}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <div className={`${styles.bubble} ${styles.aiBubble}`}>
                                <span style={{ animation: 'pulse 1s infinite' }}>Analyzing... 🧠</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className={styles.inputArea}>
                <div className={styles.inputContainer}>
                    <button className={styles.iconBtn}>
                        <IoImageOutline />
                    </button>
                    <input
                        type="text"
                        className={styles.textInput}
                        placeholder="Describe an occasion, vibe, or upload a photo..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button className={styles.sendBtn} onClick={handleSend}>
                        <IoSend />
                    </button>
                </div>
            </div>
        </div>
    );
}
