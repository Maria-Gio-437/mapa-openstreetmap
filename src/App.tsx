import React from 'react';
import MyMap from './components/MyMap';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41], // Local onde o icone fica fixo no mapa
    popupAnchor: [1, -34] // Ponto onde o popup abre em relação ao ícone
});

L.Marker.prototype.options.icon = DefaultIcon;

function App() {
  return (
    <div className="App">
      <header>
        <h1>Mapa do bloco I com OpenStreetMap</h1>
      </header>
      <main>
        <MyMap />
      </main>
    </div>
  );
}

export default App;