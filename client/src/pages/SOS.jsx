import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, AlertCircle, CheckCircle2, Mic, MapPin, Phone, Heart, Home, Star, ShieldCheck } from 'lucide-react';
import { useTranslation, SPEECH_LANG_MAP } from '../i18n/i18n';

// Fix for default marker icon in leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const SOS = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const [step, setStep] = useState('idle'); // idle, details, searching, matched, saved
  const [location, setLocation] = useState(null);
  const [selectedType, setSelectedType] = useState('');
  const [description, setDescription] = useState('');
  const [matchData, setMatchData] = useState(null);
  const [etaCountdown, setEtaCountdown] = useState(null);

  const emergencyTypes = [
    { label: t('sos.emergencyTypes.heartAttack'), icon: '❤️' },
    { label: t('sos.emergencyTypes.pregnancy'), icon: '🤰' },
    { label: t('sos.emergencyTypes.accident'), icon: '🚗' },
    { label: t('sos.emergencyTypes.snakeBite'), icon: '🐍' },
    { label: t('sos.emergencyTypes.breathing'), icon: '🫁' },
    { label: t('sos.emergencyTypes.fever'), icon: '🤒' },
    { label: t('sos.emergencyTypes.other'), icon: '🆘' }
  ];

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = SPEECH_LANG_MAP[language] || 'en-IN';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSOSPress = () => {
    speak(t('sos.speech.activated'));
    setStep('details');
    // Get location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => {
          // Fallback location if user denies geolocation
          setLocation({ lat: 19.0760, lng: 72.8777 });
        }
      );
    } else {
      setLocation({ lat: 19.0760, lng: 72.8777 });
    }
  };

  const submitEmergency = () => {
    if (!selectedType) return;
    speak(t('sos.speech.finding'));
    setStep('searching');
    
    // Simulate AI prioritization and backend match
    setTimeout(() => {
      const loc = location || { lat: 19.0760, lng: 72.8777 };
      setMatchData({
        driverName: 'Ramesh Singh',
        vehicleType: 'Ambulance Van',
        distance: '2.4 km',
        eta: '5 mins',
        phone: '+91 98765 43210',
        driverLocation: { lat: loc.lat + 0.008, lng: loc.lng + 0.008 }
      });
      speak(t('sos.speech.dispatched'));
      setStep('matched');
      setEtaCountdown(300); // 5 minutes in seconds
    }, 3000);
  };

  // ETA countdown timer
  useEffect(() => {
    if (step !== 'matched' || etaCountdown === null) return;
    if (etaCountdown <= 0) return;
    
    const timer = setInterval(() => {
      setEtaCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [step, etaCountdown]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handlePatientSaved = () => {
    speak(t('sos.speech.patientSaved'));
    setStep('saved');
  };

  const handleReset = () => {
    setStep('idle');
    setLocation(null);
    setSelectedType('');
    setDescription('');
    setMatchData(null);
    setEtaCountdown(null);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center p-4 bg-[#050508]">
      
      <AnimatePresence mode="wait">
        {/* ───── IDLE STATE ───── */}
        {step === 'idle' && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="flex-1 flex flex-col items-center justify-center w-full"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">{t('sos.idle.title')}</h2>
              <p className="text-slate-400 max-w-md mx-auto">{t('sos.idle.subtitle')}</p>
            </div>
            
            <div className="relative inline-block group cursor-pointer mb-8" onClick={handleSOSPress}>
              <div className="absolute -inset-6 bg-resq-red/30 rounded-full animate-pulse-ring"></div>
              <div className="absolute -inset-3 bg-resq-red/50 rounded-full animate-pulse"></div>
              <div className="relative bg-gradient-to-b from-resq-red to-red-700 w-44 h-44 rounded-full flex flex-col items-center justify-center shadow-[0_0_80px_rgba(229,62,62,0.8)] border-4 border-red-400 group-hover:scale-105 transition-transform duration-300">
                <AlertTriangle className="text-white w-14 h-14 mb-2" />
                <span className="font-bold text-4xl tracking-widest text-white">{t('common.sos')}</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm uppercase tracking-widest">{t('sos.idle.tapToActivate')}</p>
          </motion.div>
        )}

        {/* ───── DETAILS STATE ───── */}
        {step === 'details' && (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="w-full max-w-2xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 mt-8 shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2 text-white">
              <AlertCircle className="text-resq-red" />
              {t('sos.details.title')}
            </h3>
            <p className="text-slate-400 text-sm mb-6">{t('sos.details.subtitle')}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {emergencyTypes.map(type => (
                <button
                  key={type.label}
                  onClick={() => setSelectedType(type.label)}
                  className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                    selectedType === type.label 
                      ? 'border-resq-red bg-resq-red/20 text-white shadow-[0_0_20px_rgba(229,62,62,0.15)]' 
                      : 'border-white/10 hover:border-white/30 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span className="text-xl">{type.icon}</span>
                  <span className="font-semibold text-sm">{type.label}</span>
                </button>
              ))}
            </div>

            <div className="mb-6 relative">
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-resq-blue/50 focus:ring-1 focus:ring-resq-blue/50 outline-none placeholder:text-slate-600 resize-none"
                rows="3"
                placeholder={t('sos.details.placeholder')}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <button className="absolute bottom-4 right-4 p-2.5 bg-resq-blue/20 rounded-xl text-resq-blue hover:bg-resq-blue/30 transition-colors">
                <Mic size={18} />
              </button>
            </div>

            {location && (
              <div className="mb-6 flex items-center gap-2 text-resq-green text-sm bg-resq-green/10 border border-resq-green/20 rounded-xl px-4 py-3">
                <MapPin className="w-4 h-4" />
                {t('sos.details.locationAcquired')}: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </div>
            )}

            <button 
              onClick={submitEmergency}
              disabled={!selectedType}
              className="w-full py-4 bg-gradient-to-r from-resq-red to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold rounded-2xl text-lg disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-[0_0_30px_rgba(229,62,62,0.3)]"
            >
              {t('sos.details.findNearest')}
            </button>
          </motion.div>
        )}

        {/* ───── SEARCHING STATE ───── */}
        {step === 'searching' && (
          <motion.div
            key="searching"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center text-center w-full"
          >
            <div className="relative mb-10">
              <div className="w-28 h-28 border-4 border-resq-blue border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 border-4 border-resq-red/30 border-b-transparent rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
              </div>
            </div>
            <h3 className="text-3xl font-bold text-resq-blue mb-3">{t('sos.searching.title')}</h3>
            <p className="text-slate-400 max-w-md">{t('sos.searching.subtitle')} <span className="text-white font-semibold">{selectedType}</span> {t('sos.searching.subtitleSuffix')}</p>
          </motion.div>
        )}

        {/* ───── MATCHED STATE ───── */}
        {step === 'matched' && matchData && (
          <motion.div
            key="matched"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-4xl grid md:grid-cols-2 gap-6 mt-4 flex-1"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-resq-green flex items-center gap-2">
                    <CheckCircle2 /> {t('sos.matched.driverAssigned')}
                  </h3>
                  <p className="text-slate-400 mt-1 text-sm">{t('sos.matched.notifiedViaSMS')}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold font-mono text-resq-red">
                    {etaCountdown !== null ? formatTime(etaCountdown) : matchData.eta}
                  </div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">{t('sos.matched.etaCountdown')}</div>
                </div>
              </div>

              <div className="bg-white/5 rounded-2xl p-5 mb-6 border border-white/5">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">{t('sos.matched.driver')}</div>
                    <div className="text-xl font-bold text-white">{matchData.driverName}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">{t('sos.matched.vehicle')}</div>
                    <div className="text-xl font-bold text-white">{matchData.vehicleType}</div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <a href={`tel:${matchData.phone}`} className="flex-1 py-3 bg-resq-blue hover:bg-blue-600 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors text-white">
                    <Phone size={18} /> {t('sos.matched.callDriver')}
                  </a>
                </div>
              </div>

              <div className="p-4 bg-resq-red/10 border border-resq-red/20 rounded-2xl mb-6">
                <h4 className="font-bold text-resq-red mb-2 text-sm uppercase tracking-wider">{t('sos.matched.aiPrepTitle')}</h4>
                <ul className="text-sm text-slate-300 space-y-1 list-disc pl-4">
                  <li>{t('sos.matched.category')}: {selectedType} — {t('sos.matched.priority')}: 8/10</li>
                  <li>{t('sos.matched.prepareOxygen')}</li>
                  <li>{t('sos.matched.stretcherRequired')}</li>
                </ul>
              </div>
              
              {/* Patient Saved Button */}
              <div className="mt-auto">
                <button 
                  onClick={handlePatientSaved}
                  className="w-full py-4 bg-gradient-to-r from-resq-green to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold rounded-2xl text-lg flex items-center justify-center gap-3 shadow-[0_0_25px_rgba(56,161,105,0.3)] transition-all hover:scale-[1.02]"
                >
                  <Heart className="w-6 h-6" /> {t('sos.matched.patientSaved')}
                </button>
              </div>
            </div>

            <div className="border border-white/10 rounded-3xl overflow-hidden h-[400px] md:h-full relative bg-[#0a0a0f] z-0">
               {/* Map overlay content */}
               <div className="absolute top-4 right-4 z-[1000] bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-sm flex items-center gap-2 shadow-lg text-white">
                 <MapPin className="text-resq-red h-4 w-4" /> {t('sos.matched.distance')}: {matchData.distance}
               </div>

               {location ? (
                 <MapContainer center={[location.lat, location.lng]} zoom={14} className="w-full h-full z-0">
                    <TileLayer
                      url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                      attribution='&copy; OpenStreetMap contributors &copy; CARTO'
                    />
                    {/* Patient Marker */}
                    <Marker position={[location.lat, location.lng]}>
                      <Popup>{t('sos.map.yourLocation')}</Popup>
                    </Marker>
                    {/* Driver Marker */}
                    <Marker position={[matchData.driverLocation.lat, matchData.driverLocation.lng]}>
                      <Popup>{t('sos.map.driverPrefix')}: {matchData.driverName}</Popup>
                    </Marker>
                 </MapContainer>
               ) : (
                 <div className="w-full h-full flex items-center justify-center bg-[#0a0a0f] text-slate-500">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
                      <p>{t('sos.map.acquiringLocation')}</p>
                    </div>
                 </div>
               )}
            </div>
          </motion.div>
        )}

        {/* ───── PATIENT SAVED STATE ───── */}
        {step === 'saved' && (
          <motion.div
            key="saved"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', duration: 0.8, bounce: 0.4 }}
            className="flex-1 flex flex-col items-center justify-center text-center w-full max-w-lg px-4"
          >
            {/* Animated success circle */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2, duration: 0.8, bounce: 0.5 }}
              className="relative mb-8"
            >
              <div className="absolute -inset-8 bg-resq-green/20 rounded-full blur-3xl animate-pulse pointer-events-none"></div>
              <div className="w-32 h-32 bg-gradient-to-br from-resq-green to-green-500 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(56,161,105,0.5)] border-4 border-green-300/30">
                <ShieldCheck className="w-16 h-16 text-white" />
              </div>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl font-extrabold text-white mb-4"
            >
              {t('sos.saved.title')} <span className="text-resq-green">{t('sos.saved.titleHighlight')}</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-slate-400 mb-10 leading-relaxed"
            >
              {t('sos.saved.message')}
            </motion.p>

            {/* Mission summary card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 mb-8"
            >
              <h4 className="text-sm uppercase tracking-wider text-slate-500 mb-4 font-semibold">{t('sos.saved.missionSummary')}</h4>
              <div className="grid grid-cols-2 gap-4 text-left">
                <div>
                  <div className="text-xs text-slate-500">{t('sos.saved.emergencyType')}</div>
                  <div className="text-white font-semibold">{selectedType}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">{t('sos.saved.driver')}</div>
                  <div className="text-white font-semibold">{matchData?.driverName || 'N/A'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">{t('sos.saved.vehicle')}</div>
                  <div className="text-white font-semibold">{matchData?.vehicleType || 'N/A'}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">{t('sos.saved.distance')}</div>
                  <div className="text-white font-semibold">{matchData?.distance || 'N/A'}</div>
                </div>
              </div>
            </motion.div>

            {/* Rating */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-2 mb-10"
            >
              <span className="text-slate-400 text-sm mr-2">{t('sos.saved.rateResponse')}</span>
              {[1, 2, 3, 4, 5].map(star => (
                <button key={star} className="text-yellow-400 hover:scale-125 transition-transform">
                  <Star className="w-7 h-7 fill-current" />
                </button>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="flex gap-4 w-full"
            >
              <button
                onClick={handleReset}
                className="flex-1 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all"
              >
                {t('sos.saved.newEmergency')}
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex-1 py-4 bg-gradient-to-r from-resq-blue to-blue-600 hover:from-blue-500 hover:to-blue-400 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(49,130,206,0.3)]"
              >
                <Home className="w-5 h-5" /> {t('sos.saved.goHome')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SOS;
