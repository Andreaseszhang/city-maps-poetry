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
      coords: [48.8566, 2.3522],
      color: '#B8D8E8'
    },
    {
      id: 'lyon',
      name: 'Lyon',
      nameZh: '里昂',
      description: 'Capitale des Gaules',
      coords: [45.7640, 4.8357],
      color: '#8BB8D8'
    },
    {
      id: 'marseille',
      name: 'Marseille',
      nameZh: '马赛',
      description: 'Cité Phocéenne',
      coords: [43.2965, 5.3698],
      color: '#6B9BC3'
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-64 h-64 rounded-full opacity-[0.12]"
          style={{
            background: 'var(--color-lemon)',
            top: '10%',
            left: '10%',
            animation: 'float 8s ease-in-out infinite'
          }}
        />
        <div
          className="absolute w-48 h-48 rounded-full opacity-[0.12]"
          style={{
            background: 'var(--color-lemon)',
            top: '20%',
            right: '15%',
            animation: 'float 10s ease-in-out infinite',
            animationDelay: '1s'
          }}
        />
        <div
          className="absolute w-56 h-56 rounded-full opacity-[0.12]"
          style={{
            background: 'var(--color-lemon)',
            bottom: '15%',
            left: '50%',
            animation: 'float 12s ease-in-out infinite',
            animationDelay: '2s'
          }}
        />
        <div
          className="absolute w-40 h-40 rounded-full opacity-[0.12]"
          style={{
            background: 'var(--color-lemon)',
            bottom: '25%',
            right: '20%',
            animation: 'float 9s ease-in-out infinite',
            animationDelay: '3s'
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Hero section */}
        <header className={`text-center mb-20 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
          <h1 className="mb-6" style={{ color: 'var(--color-blue-text)' }}>
            CITY
            <br />
            MAPS
            <br />
            POETRY
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{
            color: 'var(--color-gray-text)',
            fontWeight: '300',
            letterSpacing: '0.05em'
          }}>
            在城市的每个角落，留下诗意的印记
            <br />
            <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>
              Laissez votre poésie dans chaque coin de la ville
            </span>
          </p>
        </header>

        {/* Cities grid */}
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center mb-12" style={{
            fontSize: '2rem',
            fontWeight: '300',
            letterSpacing: '0.1em'
          }}>
            探索城市 / VILLES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cities.map((city, index) => (
              <Link
                key={city.id}
                href={`/city/${city.id}`}
                className={mounted ? 'animate-fade-in' : 'opacity-0'}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="card group cursor-pointer h-full">
                  <div className="relative">
                    {/* City icon/illustration */}
                    <div
                      className="w-full h-48 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden"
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
                            transparent 20px
                          ),
                          repeating-linear-gradient(
                            90deg,
                            ${city.color}30,
                            ${city.color}30 2px,
                            transparent 2px,
                            transparent 20px
                          )`
                        }}
                      />
                      <div
                        className="w-24 h-24 rounded-full transition-transform duration-500 group-hover:scale-110"
                        style={{
                          background: city.color,
                          boxShadow: 'var(--shadow-soft)'
                        }}
                      />
                    </div>

                    {/* City info */}
                    <h3 className="mb-2 text-center">{city.name}</h3>
                    <p className="text-center mb-1" style={{
                      fontSize: '1.1rem',
                      color: 'var(--color-gray-text)',
                      fontFamily: 'var(--font-serif)'
                    }}>
                      {city.nameZh}
                    </p>
                    <p className="text-center text-sm" style={{
                      color: 'var(--color-blue-text)',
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
        <div className={`max-w-3xl mx-auto mt-24 text-center ${mounted ? 'animate-fade-in' : 'opacity-0'}`}
          style={{ animationDelay: '0.8s' }}
        >
          <div className="card">
            <h3 className="mb-4">如何使用 / Comment utiliser</h3>
            <div className="space-y-3 text-left">
              <p style={{ fontSize: '0.95rem' }}>
                <strong style={{ color: 'var(--color-blue-text)' }}>1.</strong> 选择一个城市，进入交互式地图
              </p>
              <p style={{ fontSize: '0.95rem' }}>
                <strong style={{ color: 'var(--color-blue-text)' }}>2.</strong> 在地图上点击任意位置
              </p>
              <p style={{ fontSize: '0.95rem' }}>
                <strong style={{ color: 'var(--color-blue-text)' }}>3.</strong> 输入您的诗歌，为这个地点留下诗意
              </p>
              <p style={{ fontSize: '0.95rem' }}>
                <strong style={{ color: 'var(--color-blue-text)' }}>4.</strong> 点击黄色标记，阅读他人的诗歌
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-12 mt-20">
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
  );
}
