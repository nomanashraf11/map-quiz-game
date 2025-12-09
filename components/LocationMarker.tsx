'use client';

import { Marker, Popup } from 'react-leaflet';
import { Location } from '@/types/game';
import L from 'leaflet';

// Fix for default marker icon in Next.js
const createCustomIcon = (isVisited: boolean) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background-color: ${isVisited ? '#10b981' : '#3b82f6'};
      width: 30px;
      height: 30px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <span style="
        transform: rotate(45deg);
        color: white;
        font-size: 18px;
        font-weight: bold;
      ">📍</span>
    </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
};

interface LocationMarkerProps {
  location: Location;
  isVisited: boolean;
  onClick: () => void;
}

export default function LocationMarker({ location, isVisited, onClick }: LocationMarkerProps) {
  return (
    <Marker
      position={location.coordinates}
      icon={createCustomIcon(isVisited)}
    >
      <Popup>
        <div className="p-2 min-w-[200px]">
          <h3 className="font-bold text-lg mb-2 text-gray-900">{location.name}</h3>
          <p className="text-sm text-gray-700 mb-2">{location.description}</p>
          <p className="text-xs text-gray-600 mb-3">
            📍 {location.country} | {location.category}
          </p>
          {isVisited && (
            <div className="text-xs text-green-600 mb-2">✓ Visited</div>
          )}
          <button
            onClick={onClick}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors"
          >
            {isVisited ? 'Review Questions' : 'Explore & Quiz'}
          </button>
        </div>
      </Popup>
    </Marker>
  );
}

