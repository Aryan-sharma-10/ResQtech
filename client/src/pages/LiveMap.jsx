import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Layers, Activity, Truck } from 'lucide-react';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icons
const emergencyIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #E53E3E; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 15px rgba(229,62,62,0.8);"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

const driverIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #38A169; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 15px rgba(56,161,105,0.8);"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg></div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

const LiveMap = () => {
  // Mock Data
  const center = [19.0760, 72.8777]; // Mumbai Coordinates
  const emergencies = [
    { id: 1, pos: [19.1000, 72.8800], desc: "Cardiac Arrest", severity: "high" },
    { id: 2, pos: [19.0500, 72.8500], desc: "Accident", severity: "high" }
  ];
  const drivers = [
    { id: 1, pos: [19.0900, 72.8700], status: "Active", vehicle: "Ambulance" },
    { id: 2, pos: [19.0600, 72.8600], status: "Active", vehicle: "First Responder Bike" },
    { id: 3, pos: [19.0800, 72.8900], status: "Busy", vehicle: "Ambulance" },
  ];

  return (
    <div className="relative w-full h-screen bg-[#050508] flex flex-col pt-16 hover:cursor-crosshair">
      <div className="absolute top-20 right-4 z-10 space-y-4 pointer-events-none">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-2xl pointer-events-auto">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
            <Layers className="w-5 h-5 text-resq-blue" />
            Map Legend
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-resq-red border-2 border-white shadow-[0_0_10px_rgba(229,62,62,0.8)]"></div>
              <span className="text-sm font-medium text-slate-300">Active Emergency</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-resq-green border-2 border-white shadow-[0_0_10px_rgba(56,161,105,0.8)]"></div>
              <span className="text-sm font-medium text-slate-300">Available Driver</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-2xl pointer-events-auto mt-4">
          <h3 className="text-white font-bold mb-3">Live Feed</h3>
          <div className="text-sm text-slate-300 space-y-2">
            <p className="flex items-start gap-2"><span className="text-resq-green mt-1">●</span> Driver assigned to INC-002</p>
            <p className="flex items-start gap-2"><span className="text-resq-red mt-1">●</span> New SOS: Borivali West</p>
            <p className="flex items-start gap-2"><span className="text-resq-blue mt-1">●</span> Unit 4 Online</p>
          </div>
        </div>
      </div>

      <div className="w-full flex-grow relative z-0">
        <MapContainer 
          center={center} 
          zoom={12} 
          style={{ width: '100%', height: '100%', background: '#0a0a0f' }}
          zoomControl={false}
        >
          {/* Dark map tiles matching the UI theme */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          
          {emergencies.map(em => (
            <React.Fragment key={`em-${em.id}`}>
              <Marker position={em.pos} icon={emergencyIcon}>
                <Popup className="custom-popup">
                  <div className="font-bold text-resq-red">{em.desc}</div>
                  <div className="text-xs text-slate-500">Severity: High</div>
                </Popup>
              </Marker>
              <Circle 
                center={em.pos} 
                radius={800} 
                pathOptions={{ color: '#E53E3E', fillColor: '#E53E3E', fillOpacity: 0.1, weight: 1 }} 
              />
            </React.Fragment>
          ))}

          {drivers.map(drv => (
            <Marker key={`drv-${drv.id}`} position={drv.pos} icon={driverIcon}>
              <Popup className="custom-popup">
                <div className="font-bold text-resq-green">{drv.vehicle}</div>
                <div className="text-xs text-slate-500">Status: {drv.status}</div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default LiveMap;
