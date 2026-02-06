'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { IoSend, IoImageOutline, IoExitOutline, IoShirtOutline, IoPersonOutline } from 'react-icons/io5';
import styles from './dashboard.module.css';
import { Message, processChat } from '@/lib/mockChatLogic';
import { useUser } from '@/context/UserContext';
import AiAvatar from '@/components/AiAvatar';

export default function DashboardPage() {
    const router = useRouter();
    const { userProfile, signOut } = useUser();
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', role: 'assistant', content: `Hello ${userProfile?.full_name?.split(' ')[0] || ''}! I'm your AI Stylist. Describe your occasion or ask for outfit ideas.` }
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
            styleCard: response.card,
            wardrobeItems: response.wardrobe,
            tryOn: response.tryOn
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

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const imageUrl = URL.createObjectURL(file);

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: "Analyzed this uploaded image:",
            imageUrl: imageUrl
        };

        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        // Process Image Analysis
        const response = await processChat('IMAGE_UPLOAD_EVENT');

        const aiMsg: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: response.text,
            styleCard: response.card
        };

        setIsTyping(false);
        setMessages(prev => [...prev, aiMsg]);
    };

    return (
        <div className={styles.studioContainer}>
            {/* Header */}
            <header className={styles.header}>
                <div style={{ position: 'absolute', left: '20px', top: '20px', display: 'flex', gap: '10px' }}>
                    <button onClick={() => router.push('/wardrobe')} className={styles.iconBtn} title="Wardrobe">
                        <IoShirtOutline />
                    </button>
                    <button onClick={() => router.push('/avatar')} className={styles.iconBtn} title="Avatar">
                        <IoPersonOutline />
                    </button>
                </div>
                <div style={{ position: 'absolute', right: '20px', top: '20px' }}>
                    <button onClick={signOut} className={styles.iconBtn} title="Sign Out">
                        <IoExitOutline />
                    </button>
                </div>
                <h1 className={styles.title}>AI Style Studio</h1>
                <p className={styles.subtitle}>Your personal fashion assistant</p>
            </header>


            {/* Floating 3D Assistant (Fixed Position) */}
            <div className={styles.floatingAssistant}>
                <div className={styles.splineWrapper}>
                    <AiAvatar isThinking={isTyping} />
                </div>
            </div>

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
                                {msg.imageUrl && (
                                    <div style={{ marginBottom: '0.5rem' }}>
                                        <img src={msg.imageUrl} alt="Uploaded" style={{ maxWidth: '100%', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.2)' }} />
                                    </div>
                                )}
                                <p>{msg.content}</p>

                                {/* WARDROBE CAROUSEL */}
                                {msg.wardrobeItems && (
                                    <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', marginTop: '10px', paddingBottom: '5px' }}>
                                        {msg.wardrobeItems.map((item: any) => (
                                            <div key={item.id} style={{ minWidth: '100px', cursor: 'pointer' }} onClick={() => router.push('/wardrobe')}>
                                                <img src={item.imageUrl} style={{ width: '100px', height: '100px', borderRadius: '10px', objectFit: 'cover' }} />
                                                <div style={{ fontSize: '0.7rem', marginTop: '2px', color: '#ccc' }}>{item.name}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* VIRTUAL TRY-ON CARD */}
                                {msg.tryOn && (
                                    <div style={{
                                        marginTop: '10px',
                                        background: 'rgba(0,0,0,0.3)',
                                        borderRadius: '15px',
                                        padding: '10px',
                                        border: '1px solid var(--accent-neon-purple)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                            <span>VIRTUAL AVATAR TRY-ON</span>
                                            <span style={{ color: '#d08aff' }}>{msg.tryOn.matchScore}% FIT</span>
                                        </div>
                                        <div style={{
                                            height: '200px',
                                            background: '#222',
                                            borderRadius: '10px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            position: 'relative'
                                        }}>
                                            {/* Mock Avatar Composition */}
                                            <div style={{ width: '60px', height: '120px', background: '#E0AC69', borderRadius: '30px', position: 'absolute' }}></div>
                                            <div style={{ width: '70px', height: '80px', background: 'rgba(176, 38, 255, 0.5)', borderRadius: '20px', position: 'absolute', top: '50px' }}></div>
                                            <span style={{ position: 'absolute', bottom: '10px', fontSize: '0.8rem', color: '#fff' }}>Generating fit...</span>
                                        </div>
                                        <button
                                            onClick={() => router.push('/avatar')}
                                            style={{
                                                width: '100%',
                                                marginTop: '10px',
                                                padding: '8px',
                                                background: 'rgba(255,255,255,0.1)',
                                                border: 'none',
                                                color: 'white',
                                                borderRadius: '8px',
                                                cursor: 'pointer'
                                            }}>
                                            Customize Avatar
                                        </button>
                                    </div>
                                )}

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

            {/* Suggestions (Only show when chat is empty or idle) */}
            {messages.length < 3 && (
                <div className={styles.suggestionContainer}>
                    {['Show my Wardrobe 👗', 'Try on Avatar 🧍‍♀️', 'Wedding Outfit 💍', 'Street Style 👟'].map((suggestion) => (
                        <button
                            key={suggestion}
                            className={styles.suggestionChip}
                            onClick={() => {
                                setInput(suggestion);
                                // Optional: Auto-send or just populate
                                // handleSend(suggestion); 
                            }}
                        >
                            {suggestion}
                        </button>
                    ))}
                </div>
            )}

            {/* Input Area */}
            <div className={styles.inputArea}>
                <div className={styles.inputContainer}>
                    <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                    />
                    <button className={styles.iconBtn} onClick={() => fileInputRef.current?.click()}>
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
