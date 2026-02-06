'use client';

import React, { useState } from 'react';
import { FaCommentDots, FaPaperPlane, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ChatBot.module.css';

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your AI stylist. Need an outfit for specific occasion?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Keyword-based AI Logic
        const lowerInput = input.toLowerCase();
        let responseText = "I'm not sure about that. Try asking about a specific occasion like 'wedding' or 'party', or a style like 'streetwear'.";

        if (lowerInput.includes('wedding')) responseText = "For a wedding, go for elegant pastels or deep jewel tones. Avoid white if you're a guest!";
        if (lowerInput.includes('party')) responseText = "Party time! Sparkles, neon accents, and bold cuts are trending. Try a velvet blazer or a sequin dress.";
        if (lowerInput.includes('office') || lowerInput.includes('work')) responseText = "For work, stick to neutrals like navy, black, and beige. A well-fitted blazer never fails.";
        if (lowerInput.includes('casual')) responseText = "Casual vibes call for comfortable denim, oversized tees, and clean sneakers.";
        if (lowerInput.includes('streetwear')) responseText = "Streetwear is all about layers. Hoodie + bomber jacket + cargo pants is a solid combo.";
        if (lowerInput.includes('date')) responseText = "For a date, wear something that makes you feel confident. Dark denim and a nice shirt/blouse is a classic.";

        setTimeout(() => {
            const botMsg = {
                id: Date.now() + 1,
                text: responseText,
                sender: 'bot'
            };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <div className={styles.chatContainer}>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.chatWindow}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    >
                        <div className={styles.header}>
                            <span>AI Stylist</span>
                            <FaTimes style={{ cursor: 'pointer' }} onClick={() => setIsOpen(false)} />
                        </div>

                        <div className={styles.messages}>
                            {messages.map(msg => (
                                <div key={msg.id} className={`${styles.message} ${msg.sender === 'bot' ? styles.botMsg : styles.userMsg}`}>
                                    {msg.text}
                                </div>
                            ))}
                        </div>

                        <div className={styles.inputArea}>
                            <input
                                className={styles.input}
                                placeholder="Ask for style advice..."
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyPress={e => e.key === 'Enter' && handleSend()}
                            />
                            <button className={styles.sendBtn} onClick={handleSend}><FaPaperPlane /></button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button className={styles.toggleBtn} onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <FaTimes /> : <FaCommentDots />}
            </button>
        </div>
    );
}
