export type StyleRequest = {
    occasion: string;
    stylePreference: string;
    userVibe?: string[];
    skinTone?: string;
    imageTags?: string[]; // mock analysis tags
};

export type OutfitResult = {
    image: string;
    matchScore: number;
    palette: string[];
    tips: string[];
    description: string;
};

// Mock "Knowledge Base" of styles
const styleDatabase = {
    palettes: {
        Dark: ['#B8860B', '#FF8C00', '#000000', '#333333'], // Gold, Orange, Black
        Medium: ['#FFD700', '#C0C0C0', '#F5F5DC', '#800000'], // Gold, Silver, Beige, Maroon
        Light: ['#000080', '#006400', '#800080', '#FFC0CB'], // Navy, Dark Green, Purple, Pink
    },
    vibes: {
        casual: {
            tags: ['Comfortable', 'Everyday', 'Relaxed'],
            tips: ['Pair with white sneakers', 'Keep accessories minimal', 'Roll up sleeves for a relaxed look']
        },
        formal: {
            tags: ['Elegant', 'Sharp', 'Professional'],
            tips: ['Ensure proper fit', 'Match belt with shoes', 'Add a watch for sophistication']
        },
        streetwear: {
            tags: ['Trendy', 'Urban', 'Bold'],
            tips: ['Layer with a hoodie or jacket', 'Use chunky footwear', 'Accessorize with a cap or beanie']
        }
    }
};

export function generateRecommendation(req: StyleRequest): OutfitResult {
    // 1. Determine Color Palette based on Skin Tone
    const tone = req.skinTone || 'Medium';
    // @ts-ignore
    let palette = styleDatabase.palettes[tone] || styleDatabase.palettes.Medium;

    // 2. Adjust for Occasion
    if (req.occasion.toLowerCase() === 'party') {
        palette = [...palette.slice(0, 2), '#FF00FF', '#00FFFF']; // Add neon for party
    } else if (req.occasion.toLowerCase() === 'office') {
        palette = palette.slice(0, 3).map((c: string) => c === '#FF8C00' ? '#A9A9A9' : c); // Mute colors for office
    }

    // 3. Generate Description
    const description = `For a ${req.occasion} look with a ${req.stylePreference} vibe. 
  Since you have a ${tone} skin tone, we suggest these colors to make you pop.`;

    // 4. Generate Tips based on Style
    // @ts-ignore
    const baseTips = styleDatabase.vibes[req.occasion.toLowerCase()]?.tips || styleDatabase.vibes.casual.tips;
    const tips = [
        ...baseTips,
        `Try a ${req.stylePreference} accessory to match your personal vibe.`
    ];

    // 5. Select Image (Mock logic based on keywords)
    let imageUrl = 'https://placehold.co/600x800/101010/FFF?text=Outfit';
    if (req.stylePreference === 'Streetwear') imageUrl = 'https://placehold.co/600x800/101010/FFF?text=Streetwear+Look';
    if (req.occasion === 'Formal') imageUrl = 'https://placehold.co/600x800/151515/FFF?text=Formal+Attire';

    return {
        image: imageUrl,
        matchScore: Math.floor(Math.random() * (99 - 85) + 85),
        palette,
        tips,
        description
    };
}
