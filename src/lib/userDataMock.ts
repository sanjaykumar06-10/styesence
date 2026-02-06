export interface WardrobeItem {
    id: string;
    category: 'shirt' | 'pant' | 'dress' | 'shoes' | 'accessory' | 'jacket';
    imageUrl: string;
    color: string;
    name: string;
    tags: string[];
}

export interface AvatarProfile {
    bodyType: 'hourglass' | 'athletic' | 'rectangle' | 'pear';
    skinTone: string;
    height: number;
    gender: 'female' | 'male' | 'non-binary';
    faceStyle: string;
}

export const mockWardrobe: WardrobeItem[] = [
    {
        id: '1',
        category: 'shirt',
        name: 'White Silk Blouse',
        imageUrl: 'https://placehold.co/300x400/FFFFFF/000?text=White+Blouse',
        color: '#FFFFFF',
        tags: ['Formal', 'Office', 'Classic']
    },
    {
        id: '2',
        category: 'jacket',
        name: 'Black Leather Jacket',
        imageUrl: 'https://placehold.co/300x400/101010/FFF?text=Leather+Jacket',
        color: '#000000',
        tags: ['Casual', 'Edgy', 'Night Out']
    },
    {
        id: '3',
        category: 'pant',
        name: 'Blue Denim Jeans',
        imageUrl: 'https://placehold.co/300x400/203050/FFF?text=Blue+Jeans',
        color: '#203050',
        tags: ['Casual', 'Everyday']
    },
    {
        id: '4',
        category: 'dress',
        name: 'Red Evening Gown',
        imageUrl: 'https://placehold.co/300x400/800000/FFF?text=Red+Gown',
        color: '#800000',
        tags: ['Party', 'Formal', 'Elegant']
    },
    {
        id: '5',
        category: 'shoes',
        name: 'Black Stilettos',
        imageUrl: 'https://placehold.co/300x400/050505/FFF?text=Stilettos',
        color: '#000000',
        tags: ['Formal', 'Party']
    },
    {
        id: '6',
        category: 'accessory',
        name: 'Gold Chain Necklace',
        imageUrl: 'https://placehold.co/300x400/D4AF37/000?text=Gold+Necklace',
        color: '#D4AF37',
        tags: ['Accessory', 'Gold']
    }
];

export const mockAvatar: AvatarProfile = {
    bodyType: 'hourglass',
    skinTone: '#E0AC69',
    height: 170,
    gender: 'female',
    faceStyle: 'model-1'
};
