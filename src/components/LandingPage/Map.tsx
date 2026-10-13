'use client';

import React, {useEffect} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLanguage } from '@/components/LanguageProvider';
import { t } from '@/lib/utils';

export default function Map() {
    const { lang } = useLanguage();

    useEffect(() => {
        if (typeof window !== "undefined") {
            // Check if map container exists
            const container = document.getElementById('map');
            if (!container) return;

            const rajkCoordinates: [number, number] = [47.49251303722601, 19.06775072583742];


            const map = L.map('map', {
                attributionControl: true,
                zoomControl: true,
                dragging: true,
                scrollWheelZoom: false,
                doubleClickZoom: false,
                boxZoom: false,
                touchZoom: false,
                closePopupOnClick: false,
            }).setView(rajkCoordinates, 16);

            // A Carto csempéi már API-kulcsot kérnek, ezért OSM csempéket használunk
            map.attributionControl.setPrefix(false);
            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
            }).addTo(map);

            const markerHtml = `
                    <svg width="40" height="50" viewBox="0 0 40 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                        <path d="M20 0C9 0 0 9 0 20C0 35 20 50 20 50C20 50 40 35 40 20C40 9 31 0 20 0Z" fill="#1C9647" filter="url(#glow)"/>
                        <circle cx="20" cy="20" r="8" fill="#FBFBEF"/>
                    </svg>
                `;

            const customIcon = L.divIcon({
                className: 'custom-map-pin',
                html: markerHtml,
                iconSize: [40, 50],
                iconAnchor: [20, 50],
                popupAnchor: [0, -50]
            });

            const marker = L.marker(rajkCoordinates, { icon: customIcon }).addTo(map);
            const popupHtml = `<strong>Rajk Szakkollégium</strong><br>${t(lang, 'Budapest, Horánszky utca 6', 'Budapest, Horánszky Street 6')}`;
            marker.bindPopup(popupHtml).openPopup();

            // Force map to update its size after rendering
            setTimeout(() => {
                map.invalidateSize();
            }, 100);

            return () => {
                map.remove();
            };
        }
    }, [lang]);

    return (
        <>
            <style>
                {`
                #map {
                    background-color: #FBFBEF;
                }
                /* Az OSM csempék tompított, krémes tónusban, hogy illeszkedjenek a bézs arculathoz. */
                .leaflet-tile-pane {
                    filter: saturate(0.35) sepia(0.25) brightness(1.03) contrast(0.92);
                }
                .leaflet-control-attribution {
                    background-color: rgba(251, 251, 239, 0.85) !important;
                    color: rgba(0, 0, 0, 0.6) !important;
                    font-size: 10px !important;
                }
                .leaflet-control-attribution a {
                    color: #1C9647 !important;
                }
                .leaflet-bar.leaflet-control-zoom {
                    border: 1px solid rgba(28, 150, 71, 0.3) !important;
                    border-radius: 8px !important;
                    overflow: hidden;
                    box-shadow: 0 4px 12px rgba(28, 150, 71, 0.15) !important;
                }
                .leaflet-control-zoom a {
                    color: #1C9647 !important;
                    background-color: #FBFBEF !important;
                    border-color: rgba(28, 150, 71, 0.2) !important;
                    transition: all 0.2s ease;
                }
                .leaflet-control-zoom a:hover {
                    background-color: #1C9647 !important;
                    color: #FBFBEF !important;
                }
                .custom-map-pin {
                    animation: pulse 2s infinite;
                    background: transparent;
                    border: none;
                }
                @keyframes pulse {
                    0% { filter: drop-shadow(0 0 0 rgba(28, 150, 71, 0.7)); }
                    70% { filter: drop-shadow(0 0 8px rgba(28, 150, 71, 0.7)); }
                    100% { filter: drop-shadow(0 0 0 rgba(28, 150, 71, 0)); }
                }
                .leaflet-popup-content-wrapper, .leaflet-popup-tip {
                    background-color: #FBFBEF !important;
                    border: 1px solid rgba(28, 150, 71, 0.4) !important;
                    box-shadow: 0 4px 15px rgba(28, 150, 71, 0.2) !important;
                }
                .leaflet-popup-content-wrapper {
                    border-radius: 10px !important;
                }
                .leaflet-popup-content {
                    color: #000 !important;
                    font-family: inherit;
                    font-size: 14px !important;
                    margin: 12px !important;
                    line-height: 1.5;
                }
                .leaflet-popup-content strong {
                    color: #1C9647;
                }
                `}
            </style>
            <div id="map" className="relative" style={{ height: '100%', width: '100%' }} />
        </>
    );
}