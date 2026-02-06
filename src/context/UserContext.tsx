'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

type UserProfile = {
    id: string;
    email: string;
    full_name?: string;
    gender?: string;
    age?: number;
    skin_tone?: string;
    body_type?: string;
    style_vibe?: string[];
};

const UserContext = createContext<{
    user: any | null;
    userProfile: UserProfile | null;
    loading: boolean;
    signOut: () => void;
    updateProfile: (data: Partial<UserProfile>) => Promise<void>;
}>({
    user: null,
    userProfile: null,
    loading: true,
    signOut: () => { },
    updateProfile: async () => { },
});

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<any | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        if (!isSupabaseConfigured()) {
            console.log("Supabase not configured, skipping session check.");
            setLoading(false);
            return;
        }

        // Check active session
        const getSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchProfile(session.user.id);
            } else {
                setLoading(false);
            }
        };

        getSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchProfile(session.user.id);
            } else {
                setUserProfile(null);
                setLoading(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('user_profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (data) {
                setUserProfile(data);
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const updateProfile = async (data: Partial<UserProfile>) => {
        if (!user) return;

        // Optimistic update
        setUserProfile(prev => prev ? { ...prev, ...data } : null); // null check might be loose here

        const { error } = await supabase
            .from('user_profiles')
            .upsert({ id: user.id, ...data });

        if (error) {
            console.error('Error updating profile:', error);
        }
    };

    const signOut = async () => {
        await supabase.auth.signOut();
        router.push('/auth');
    };

    return (
        <UserContext.Provider value={{ user, userProfile, loading, signOut, updateProfile }}>
            {children}
        </UserContext.Provider>
    );
}

export const useUser = () => useContext(UserContext);
