'use client';

import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom marker icon
const createCustomIcon = () => {
    return L.divIcon({
        className: 'custom-marker',
        html: `<div class="poetry-marker">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2L12 8H18L13 12L15 18L10 14L5 18L7 12L2 8H8L10 2Z" fill="#4A7BA7"/>
      </svg>
    </div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20],
    });
};

function MapClickHandler({ onMapClick }) {
    useMapEvents({
        click: (e) => {
            onMapClick(e.latlng);
        },
    });
    return null;
}

export default function InteractiveMap({ cityId, center, zoom = 13 }) {
    const [poems, setPoems] = useState([]);
    const [showPoetryForm, setShowPoetryForm] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [newPoem, setNewPoem] = useState({ title: '', author: '', content: '' });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Load poems from localStorage
        const savedPoems = localStorage.getItem(`poems-${cityId}`);
        if (savedPoems) {
            setPoems(JSON.parse(savedPoems));
        }
    }, [cityId]);

    const handleMapClick = (latlng) => {
        setSelectedLocation(latlng);
        setShowPoetryForm(true);
    };

    const handleSubmitPoem = (e) => {
        e.preventDefault();
        if (!newPoem.content.trim()) return;

        const poem = {
            id: Date.now(),
            ...newPoem,
            location: selectedLocation,
            createdAt: new Date().toISOString(),
        };

        const updatedPoems = [...poems, poem];
        setPoems(updatedPoems);
        localStorage.setItem(`poems-${cityId}`, JSON.stringify(updatedPoems));

        // Reset form
        setNewPoem({ title: '', author: '', content: '' });
        setShowPoetryForm(false);
        setSelectedLocation(null);
    };

    const handleDeletePoem = (poemId) => {
        const updatedPoems = poems.filter(p => p.id !== poemId);
        setPoems(updatedPoems);
        localStorage.setItem(`poems-${cityId}`, JSON.stringify(updatedPoems));
    };

    if (!mounted) {
        return (
            <div className="w-full h-[600px] rounded-2xl flex items-center justify-center"
                style={{ background: 'var(--color-sky-light)' }}>
                <p style={{ color: 'var(--color-blue-text)' }}>加载地图中...</p>
            </div>
        );
    }

    return (
        <div className="relative">
            <MapContainer
                center={center}
                zoom={zoom}
                style={{ height: '600px', width: '100%', borderRadius: '20px' }}
                className="shadow-lg"
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                <MapClickHandler onMapClick={handleMapClick} />

                {poems.map((poem) => (
                    <Marker
                        key={poem.id}
                        position={[poem.location.lat, poem.location.lng]}
                        icon={createCustomIcon()}
                    >
                        <Popup maxWidth={300}>
                            <div className="p-2">
                                <h4 style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.2rem',
                                    color: 'var(--color-blue-text)',
                                    marginBottom: '0.5rem'
                                }}>
                                    {poem.title || '无题'}
                                </h4>
                                {poem.author && (
                                    <p style={{
                                        fontSize: '0.85rem',
                                        color: 'var(--color-gray-text)',
                                        marginBottom: '0.75rem',
                                        fontStyle: 'italic'
                                    }}>
                                        — {poem.author}
                                    </p>
                                )}
                                <p style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1rem',
                                    lineHeight: '1.8',
                                    color: 'var(--color-gray-text)',
                                    whiteSpace: 'pre-wrap',
                                    marginBottom: '1rem'
                                }}>
                                    {poem.content}
                                </p>
                                <button
                                    onClick={() => handleDeletePoem(poem.id)}
                                    style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--color-blue-soft)',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        textDecoration: 'underline',
                                        padding: 0
                                    }}
                                >
                                    删除
                                </button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            {/* Poetry creation form */}
            {mounted && showPoetryForm && typeof document !== 'undefined' && createPortal(
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-[99999] p-4 md:p-8"
                    onClick={() => setShowPoetryForm(false)}
                    style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh' }}
                >
                    <div
                        className="card max-w-[850px] w-full animate-fade-in"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            padding: '0',
                            boxShadow: '0 25px 80px rgba(0, 0, 0, 0.3)',
                            border: 'none'
                        }}
                    >
                        {/* Map Preview Slice */}
                        <div style={{ height: '300px', width: '100%', position: 'relative', overflow: 'hidden' }}>
                            {selectedLocation && (
                                <MapContainer
                                    center={[selectedLocation.lat, selectedLocation.lng]}
                                    zoom={15}
                                    zoomControl={false}
                                    scrollWheelZoom={false}
                                    doubleClickZoom={false}
                                    dragging={false}
                                    boxZoom={false}
                                    style={{ height: '100%', width: '100%' }}
                                >
                                    <TileLayer
                                        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                                    />
                                    <Marker
                                        position={[selectedLocation.lat, selectedLocation.lng]}
                                        icon={L.divIcon({
                                            className: 'pushpin-marker',
                                            html: `<div style="transform: translate(-50%, -100%)">
                                              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="#ff4d4d"/>
                                              </svg>
                                            </div>`,
                                            iconSize: [32, 32],
                                            iconAnchor: [0, 0]
                                        })}
                                    />
                                </MapContainer>
                            )}
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                height: '40px',
                                background: 'linear-gradient(to top, white, transparent)',
                                zIndex: 1000
                            }} />
                        </div>

                        <div style={{ padding: '2.5rem' }}>
                            <h3 className="mb-6 text-center" style={{ fontSize: '2rem' }}>创作诗歌 / Créer un poème</h3>
                            <form onSubmit={handleSubmitPoem} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label
                                            htmlFor="title"
                                            style={{
                                                display: 'block',
                                                marginBottom: '0.5rem',
                                                fontSize: '1rem',
                                                color: 'var(--color-blue-text)',
                                                fontWeight: '500'
                                            }}
                                        >
                                            标题 (可选)
                                        </label>
                                        <input
                                            id="title"
                                            type="text"
                                            value={newPoem.title}
                                            onChange={(e) => setNewPoem({ ...newPoem, title: e.target.value })}
                                            placeholder="为您的诗歌取个名字..."
                                            style={{ fontSize: '1rem', padding: '1rem 1.25rem' }}
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="author"
                                            style={{
                                                display: 'block',
                                                marginBottom: '0.5rem',
                                                fontSize: '1rem',
                                                color: 'var(--color-blue-text)',
                                                fontWeight: '500'
                                            }}
                                        >
                                            作者 (可选)
                                        </label>
                                        <input
                                            id="author"
                                            type="text"
                                            value={newPoem.author}
                                            onChange={(e) => setNewPoem({ ...newPoem, author: e.target.value })}
                                            placeholder="您的名字..."
                                            style={{ fontSize: '1rem', padding: '1rem 1.25rem' }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="content"
                                        style={{
                                            display: 'block',
                                            marginBottom: '0.5rem',
                                            fontSize: '1rem',
                                            color: 'var(--color-blue-text)',
                                            fontWeight: '500'
                                        }}
                                    >
                                        诗歌内容 *
                                    </label>
                                    <textarea
                                        id="content"
                                        value={newPoem.content}
                                        onChange={(e) => setNewPoem({ ...newPoem, content: e.target.value })}
                                        placeholder="在这里写下您的诗歌..."
                                        required
                                        rows={8}
                                        style={{ fontSize: '1.2rem', padding: '1.25rem' }}
                                    />
                                </div>

                                <div className="flex gap-6 pt-4">
                                    <button
                                        type="submit"
                                        className="flex-1"
                                        style={{
                                            background: 'var(--color-blue-text)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '12px',
                                            padding: '0.75rem 1.5rem',
                                            fontSize: '1rem',
                                            fontWeight: '500',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        发布诗歌
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowPoetryForm(false)}
                                        className="flex-1"
                                        style={{
                                            background: '#f8fafc',
                                            color: '#1a365d',
                                            border: '2px solid #e2e8f0',
                                            borderRadius: '12px',
                                            padding: '0.75rem 1.5rem',
                                            fontSize: '1rem',
                                            fontWeight: '500',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        取消
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>,
                document.body
            )}

            {/* Info panel */}
            <div className="mt-6 card">
                <p className="text-center" style={{ fontSize: '0.9rem' }}>
                    <strong style={{ color: 'var(--color-blue-text)' }}>💡 提示：</strong>
                    点击地图上的任意位置创建诗歌，点击黄色标记查看已有的诗歌
                </p>
                <p className="text-center mt-2" style={{ fontSize: '0.85rem', opacity: 0.8 }}>
                    当前已有 <strong style={{ color: 'var(--color-blue-text)' }}>{poems.length}</strong> 首诗歌
                </p>
            </div>
        </div>
    );
}
