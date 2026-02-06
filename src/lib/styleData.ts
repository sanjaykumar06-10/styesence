export interface StyleOption {
    id: string;
    name: string;
    variation: string;
    matchScore: number;
    tags: string[];
    palette: string[];
    tips: string[];
    imageUrl: string;
    description: string;
}

export const styleOptions: StyleOption[] = [
    {
        id: 'streetwear-neon',
        name: 'Streetwear',
        variation: 'Neon Cyberpunk',
        matchScore: 98,
        tags: ['Casual', 'Night Out', 'Urban'],
        palette: ['#000000', '#b026ff', '#00ffff', '#333333'],
        tips: [
            'Pair oversized hoodies with cargo pants.',
            'Use neon accessories to pop against dark fabrics.',
            'Chunky sneakers are a must.'
        ],
        imageUrl: 'https://placehold.co/600x800/101010/FFF?text=Neon+Streetwear',
        description: 'A futuristic take on urban street style, blending comfort with high-visibility accents.'
    },
    {
        id: 'formal-future',
        name: 'Formal',
        variation: 'Future Executive',
        matchScore: 95,
        tags: ['Office', 'Meeting', 'Professional'],
        palette: ['#1a1a1a', '#ffffff', '#2c3e50', '#7f8c8d'],
        tips: [
            'Opt for sharp structural blazers.',
            'Monochrome layers create a sleek silhouette.',
            'Minimalist leather accessories.'
        ],
        imageUrl: 'https://placehold.co/600x800/151515/FFF?text=Future+Formal',
        description: 'Sharp, structured, and commanding. A modern evolution of the classic suit.'
    },
    {
        id: 'minimal-zen',
        name: 'Minimal',
        variation: 'Zen Tech',
        matchScore: 89,
        tags: ['Casual', 'Daytime', 'Relaxed'],
        palette: ['#F5F5F5', '#888888', '#D1A075', '#333333'],
        tips: [
            'Focus on fabric quality over patterns.',
            'Earth tones mixed with tech fabrics.',
            'Keep accessories strictly functional.'
        ],
        imageUrl: 'https://placehold.co/600x800/202020/FFF?text=Minimal+Zen',
        description: 'Effortless elegance through simplicity. Where comfort meets sophisticated design.'
    },
    {
        id: 'party-glam',
        name: 'Party',
        variation: 'Digital Glam orama',
        matchScore: 92,
        tags: ['Party', 'Club', 'Event'],
        palette: ['#FF0099', '#3300FF', '#111111', '#Silver'],
        tips: [
            'Reflective materials catch the light.',
            'Bold asymmetrical cuts.',
            'Statement jewelry is key.'
        ],
        imageUrl: 'https://placehold.co/600x800/252525/FFF?text=Digital+Glam',
        description: 'High-energy fashion designed to stand out in the crowd and under the lights.'
    },
    {
        id: 'traditional-modern',
        name: 'Traditional',
        variation: 'Neo-Heritage',
        matchScore: 85,
        tags: ['Wedding', 'Festive', 'Cultural'],
        palette: ['#800000', '#D4AF37', '#000000', '#Cream'],
        tips: [
            'Mix traditional cuts with modern fabrics.',
            'Gold accents on deep rich colors.',
            'Layer with a contemporary jacket.'
        ],
        imageUrl: 'https://placehold.co/600x800/303030/FFF?text=Neo+Heritage',
        description: 'Timeless cultural aesthetics reimagined for the modern era.'
    },
    {
        id: 'avant-garde',
        name: 'Avant-Garde',
        variation: 'Constructivist',
        matchScore: 88,
        tags: ['Art Event', 'Runway', 'Bold'],
        palette: ['#FFFFFF', '#000000', '#FF0000', '#Grey'],
        tips: [
            'Play with exaggerated silhouettes.',
            'Contrast hard lines with soft drapes.',
            'Footwear should be architectural.'
        ],
        imageUrl: 'https://placehold.co/600x800/353535/FFF?text=Avant+Garde',
        description: 'Fashion as art. Breaking boundaries and challenging norms.'
    }
];
