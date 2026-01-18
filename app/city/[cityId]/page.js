'use client';

import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

// Dynamic import to avoid SSR issues with Leaflet
const InteractiveMap = dynamic(
    () => import('@/app/components/InteractiveMap'),
    { ssr: false }
);

const cityData = {
    paris: {
        name: 'Paris',
        nameZh: '巴黎',
        description: 'La Ville Lumière',
        center: [48.8566, 2.3522],
        zoom: 13,
        color: '#B8D8E8',
        intro: '在塞纳河畔，在埃菲尔铁塔下，在蒙马特的石阶上，留下您的诗意时刻。'
    },
    lyon: {
        name: 'Lyon',
        nameZh: '里昂',
        description: 'Capitale des Gaules',
        center: [45.7640, 4.8357],
        zoom: 13,
        color: '#8BB8D8',
        intro: '在索恩河与罗纳河的交汇处，在老城的秘密小巷中，书写您的诗篇。'
    },
    marseille: {
        name: 'Marseille',
        nameZh: '马赛',
        description: 'Cité Phocéenne',
        center: [43.2965, 5.3698],
        zoom: 13,
        color: '#6B9BC3',
        intro: '在地中海的蔚蓝海岸，在老港的渔船旁，记录您的诗意瞬间。'
    }
};

export default function CityPage() {
    const params = useParams();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const cityId = params.cityId;
    const city = cityData[cityId];

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!city) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="card text-center">
                    <h2 className="mb-4">城市未找到</h2>
                    <button onClick={() => router.push('/')} className="btn-primary">
                        返回首页
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="absolute w-96 h-96 rounded-full opacity-[0.08]"
                    style={{
                        background: city.color,
                        top: '-10%',
                        right: '-10%',
                        filter: 'blur(80px)'
                    }}
                />
                <div
                    className="absolute w-64 h-64 rounded-full opacity-[0.08]"
                    style={{
                        background: 'var(--color-lemon)',
                        bottom: '-5%',
                        left: '-5%',
                        filter: 'blur(80px)'
                    }}
                />
            </div>

            {/* Main content - Header part */}
            <div className="relative z-10">
                {/* Header */}
                <div className={`mb-16 mt-32 max-w-6xl mx-auto ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
                    <div className="flex justify-start mb-16">
                        <button
                            onClick={() => router.push('/')}
                            className="btn-secondary"
                            style={{
                                padding: '0.875rem 2.5rem',
                                color: 'var(--color-blue-text)',
                                fontWeight: '500',
                                backgroundColor: 'white',
                                border: '1.5px solid var(--color-sky-medium)',
                                boxShadow: 'var(--shadow-soft)'
                            }}
                        >
                            ← 返回首页
                        </button>
                    </div>

                    <div className="text-center mb-16">
                        <h1 className="mb-6" style={{
                            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                            color: 'var(--color-blue-text)',
                            fontWeight: '300',
                            lineHeight: '1.1'
                        }}>
                            {city.name}
                        </h1>
                        <p style={{
                            fontSize: '2rem',
                            fontFamily: 'var(--font-serif)',
                            color: 'var(--color-gray-text)',
                            marginBottom: '1rem',
                            fontWeight: '500'
                        }}>
                            {city.nameZh}
                        </p>
                        <p style={{
                            fontSize: '1.25rem',
                            fontStyle: 'italic',
                            color: 'var(--color-blue-text)',
                            marginBottom: '2.5rem',
                            fontWeight: '400'
                        }}>
                            {city.description}
                        </p>
                        <p style={{
                            fontSize: '1.1rem',
                            maxWidth: '800px',
                            margin: '0 auto',
                            lineHeight: '2',
                            color: 'var(--color-gray-text)',
                            fontWeight: '400'
                        }}>
                            {city.intro}
                        </p>
                    </div>
                </div>
            </div>

            {/* Full Width Map Section - Outside the constrained container */}
            <div className={`w-full h-[750px] relative z-20 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: '0.2s' }}
            >
                <div className="w-full h-full shadow-2xl">
                    <InteractiveMap
                        cityId={cityId}
                        center={city.center}
                        zoom={city.zoom}
                    />
                </div>
            </div>

            <div className="relative z-10 w-[80%] max-w-6xl mx-auto">
                {/* Additional info */}
                <div className={`py-24 grid grid-cols-1 md:grid-cols-2 gap-6 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}
                    style={{ animationDelay: '0.4s' }}
                >
                    <div className="card">
                        <h3 className="mb-3" style={{ fontSize: '1.3rem' }}>关于诗歌地图</h3>
                        <p style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>
                            城市地图诗歌是一个将地理位置与文学创作相结合的项目。
                            每一个标记都代表着一个独特的故事，一段珍贵的记忆，
                            或是一瞬间的灵感。在这里，城市不仅是空间，更是情感的载体。
                        </p>
                    </div>

                    <div className="card">
                        <h3 className="mb-3" style={{ fontSize: '1.3rem' }}>À propos</h3>
                        <p style={{ fontSize: '0.9rem', lineHeight: '1.8' }}>
                            City Maps Poetry est un projet qui combine la géographie
                            et la création littéraire. Chaque marqueur représente une
                            histoire unique, un souvenir précieux ou un moment d'inspiration.
                            Ici, la ville n'est pas seulement un espace, mas un porteur d'émotions.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <footer className="relative z-10 text-center py-12 mt-16">
                    <p style={{
                        fontSize: '0.85rem',
                        color: 'var(--color-gray-text)',
                        opacity: 0.7,
                        letterSpacing: '0.1em'
                    }}>
                        CITY MAPS POETRY © 2026
                    </p>
                </footer>
            </div>
        </div>
    );
}
