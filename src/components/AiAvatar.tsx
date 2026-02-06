'use client';

import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';

interface AiAvatarProps {
    isThinking: boolean;
}

export default function AiAvatar({ isThinking }: AiAvatarProps) {
    return (
        <motion.div
            style={{ width: '100%', height: '100%', position: 'relative' }}
            animate={{
                filter: isThinking ? 'drop-shadow(0 0 20px #b026ff)' : 'drop-shadow(0 0 5px rgba(176, 38, 255, 0.2))'
            }}
            transition={{ duration: 0.5 }}
        >
            <Spline scene="https://prod.spline.design/6A37dqpcG790uOlp/scene.splinecode" />

            {/* Thinking Pulse Overlay */}
            {isThinking && (
                <motion.div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '200px',
                        height: '200px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(176, 38, 255, 0.2), transparent)',
                        pointerEvents: 'none',
                        zIndex: -1
                    }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                />
            )}
        </motion.div>
    );
}
