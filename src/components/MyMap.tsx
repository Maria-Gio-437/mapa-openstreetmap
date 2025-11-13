import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { LatLngExpression } from 'leaflet';

const MyMap: React.FC = () => {
  const position: LatLngExpression = [-17.78623, -50.96213];

  return (
    <MapContainer
      center={position} // Posição inicial
      zoom={13} 
      style={{ height: '500px', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Marcador */}
      <Marker position={position}>
        <Popup>
          Marcador no mapa
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default MyMap;