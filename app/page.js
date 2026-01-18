'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cities = [
    {
      id: 'paris',
      name: 'Paris',
      nameZh: '巴黎',
      description: 'La Ville Lumière',
      color: '#B8D8E8'
    },
    {
      id: 'lyon',
      name: 'Lyon',
      nameZh: '里昂',
      description: 'Capitale des Gaules',
      color: '#8BB8D8'
    },
    {
      id: 'marseille',
      name: 'Marseille',
      nameZh: '马赛',
      description: 'Cité Phocéenne',
      color: '#6B9BC3'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[#f0f9ff]">
      {/* Hero Section */}
      <section
        className="hero-section"
        style={{
          backgroundImage: `url('/hero-map.jpg')`,
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-text-container">
          <div className="splatter-bg" />
          <h1 className="relative z-10 flex flex-col items-center leading-none" style={{
            fontWeight: '800',
            color: '#1a365d',
            fontSize: 'clamp(4rem, 15vw, 9rem)',
            letterSpacing: '0.05em'
          }}>
            <span>CITY</span>
            <span>MAPS</span>
            <span>POETRY</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl relative z-10" style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            color: '#2c4a7c'
          }}>
            Laissez votre poésie dans chaque coin de la ville
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('explore');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary mt-12 relative z-10"
            style={{
              background: 'linear-gradient(135deg, #2c4a7c 0%, #1a365d 100%)',
              padding: '1rem 2.5rem'
            }}
          >
            探索城市 / EXPLORER
          </button>
        </div>
      </section>

      {/* Main content */}
      <div id="explore" className="relative z-10 container mx-auto px-6 py-12 bg-[#f0f9ff]">
        {/* Cities grid */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center" style={{
            fontSize: '2.8rem',
            fontWeight: '300',
            letterSpacing: '0.15em',
            color: '#1a365d',
            marginTop: '2rem',
            marginBottom: '2rem'
          }}>
            探索城市 / VILLES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {cities.map((city, index) => (
              <Link
                key={city.id}
                href={`/city/${city.id}`}
                className={mounted ? 'animate-fade-in' : 'opacity-0'}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="card group cursor-pointer h-full border-none hover:shadow-2xl transition-all duration-500 bg-white/80">
                  <div className="relative">
                    {/* City icon/illustration */}
                    <div
                      className="w-full h-48 md:h-64 rounded-2xl mb-6 md:mb-8 flex items-center justify-center relative overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${city.color}40 0%, ${city.color}20 100%)`
                      }}
                    >
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage: `repeating-linear-gradient(
                            0deg,
                            ${city.color}30,
                            ${city.color}30 2px,
                            transparent 2px,
                            transparent 24px
                          ),
                          repeating-linear-gradient(
                            90deg,
                            ${city.color}30,
                            ${city.color}30 2px,
                            transparent 2px,
                            transparent 24px
                          )`
                        }}
                      />
                      <div
                        className="w-20 h-20 md:w-32 md:h-32 rounded-full transition-all duration-700 group-hover:scale-110 group-hover:rotate-12"
                        style={{
                          background: city.color,
                          boxShadow: 'var(--shadow-medium)'
                        }}
                      />
                    </div>

                    {/* City info */}
                    <h3 className="mb-2 text-center" style={{ fontSize: 'clamp(1.2rem, 4vw, 2rem)', color: '#1a365d' }}>{city.name}</h3>
                    <p className="text-center mb-2" style={{
                      fontSize: 'clamp(1rem, 3vw, 1.5rem)',
                      color: 'var(--color-gray-text)',
                      fontFamily: 'var(--font-serif)'
                    }}>
                      {city.nameZh}
                    </p>
                    <p className="text-center text-xs md:text-sm" style={{
                      color: '#2c4a7c',
                      fontStyle: 'italic',
                      fontWeight: '400'
                    }}>
                      {city.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* About section */}
        <div className="max-w-4xl mx-auto mt-32">
          <div className="card p-12 text-center">
            <h2 className="mb-8" style={{ fontSize: '2.5rem' }}>关于项目 / À propos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
              <div>
                <p className="mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                  城市地图诗歌是一个交互式文学地图项目。我们相信，城市的每一个角落都蕴藏着独特的诗意。
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                  通过在地图上留下您的诗歌，我们共同描绘出一幅属于这座城市的情感地图。
                </p>
              </div>
              <div>
                <p className="mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                  City Maps Poetry est un projet de cartographie littéraire interactive. Nous croyons que chaque coin de la ville recèle une poésie unique.
                </p>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                  En laissant vos poèmes sur la carte, nous dessinons ensemble une carte émotionnelle de la ville.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-16 bg-[#f0f9ff]">
        <div className="max-w-4xl mx-auto px-6">
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.25rem',
            color: 'var(--color-blue-text)',
            marginBottom: '1rem'
          }}>
            CITY MAPS POETRY
          </p>
          <p style={{
            fontSize: '0.85rem',
            color: 'var(--color-gray-text)',
            opacity: 0.7,
            letterSpacing: '0.2em'
          }}>
            © 2026 PROJET DE CARTOGRAPHIE POÉTIQUE
          </p>
        </div>
      </footer>
    </div>
  );
}
