import { StyleOption, styleOptions } from './styleData';
import { mockWardrobe, WardrobeItem } from './userDataMock';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    styleCard?: StyleOption;
    imageUrl?: string;
    wardrobeItems?: WardrobeItem[];
    tryOn?: {
        avatarId: string;
        clothId: string;
        matchScore: number;
    };
}

const RESPONSES = {
    GREETING: "Hello! I'm your AI Stylist. Access your 'Wardrobe', update your 'Avatar', or ask for advice!",
    DEFAULT: "I can help with that. Try asking to 'Show my wardrobe' or 'Rate my outfit'.",
    Analyzing: "Analyzing... 🧠",
};

export async function processChat(input: string): Promise<{ text: string, card?: StyleOption, wardrobe?: WardrobeItem[], tryOn?: any }> {
    // Simulate AI delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lowerInput = input.toLowerCase();

    // WARDROBE INTENT
    if (lowerInput.includes('wardrobe') || lowerInput.includes('closet') || lowerInput.includes('clothes')) {
        return {
            text: "Here are some items from your digital wardrobe. I can help you style these!",
            wardrobe: mockWardrobe.slice(0, 4) // Return first 4 items
        };
    }

    // AVATAR / TRY-ON INTENT
    if (lowerInput.includes('avatar') || lowerInput.includes('try on') || lowerInput.includes('wear')) {
        return {
            text: "I've visualized this look on your personal avatar. The fit looks great for your body type!",
            tryOn: {
                avatarId: 'user-avatar-1',
                clothId: 'recommended-1',
                matchScore: 94
            }
        };
    }

    // EXISTING LOGIC (Style Recommendations)
    if (lowerInput.includes('wedding') || lowerInput.includes('formal') || lowerInput.includes('suit')) {
        return {
            text: "For a formal event like a wedding, I recommend a sharp, structured look. This 'Future Formal' style commands respect while maintaining modern elegance.",
            card: styleOptions.find(s => s.id === 'formal-future')
        };
    }

    if (lowerInput.includes('party') || lowerInput.includes('club') || lowerInput.includes('night')) {
        return {
            text: "This 'Digital Glam' look is perfect. I see you have a similar leather jacket in your wardrobe!",
            card: styleOptions.find(s => s.id === 'party-glam')
        };
    }

    if (input === 'IMAGE_UPLOAD_EVENT') {
        return {
            text: "I love this piece! It would look amazing with the 'Gold Chain Necklace' from your wardrobe.",
            card: styleOptions.find(s => s.id === 'traditional-modern')
        };
    }

    if (lowerInput.includes('casual') || lowerInput.includes('street')) {
        return {
            text: "Casual and cool. This 'Neon Streetwear' set matches your vibe.",
            card: styleOptions.find(s => s.id === 'streetwear-neon')
        };
    }

    if (lowerInput.includes('minimal') || lowerInput.includes('simple') || lowerInput.includes('clean')) {
        return {
            text: "Less is often more. The 'Minimal Zen' aesthetic focuses on premium fabrics and neutral tones for an effortless look.",
            card: styleOptions.find(s => s.id === 'minimal-zen')
        };
    }

    if (lowerInput.includes('art') || lowerInput.includes('gallery') || lowerInput.includes('creative')) {
        return {
            text: "For a creative setting, why not push the boundaries? The 'Avant-Garde' style uses bold silhouettes to treat fashion as art.",
            card: styleOptions.find(s => s.id === 'avant-garde')
        };
    }

    // Default fallback
    return {
        text: RESPONSES.DEFAULT
    };
}
