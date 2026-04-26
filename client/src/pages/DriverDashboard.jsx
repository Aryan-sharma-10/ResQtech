import React, { useState } from 'react';
import { MapPin, Navigation, Phone, CheckCircle, AlertTriangle, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from '../i18n/i18n';

const defaultEmergencies = [
  { id: 1, type: "Medical Emergency", location: "Khed Village, 4km away", time: "2 mins ago", patient: "Unknown", contact: "+91 9876543210" },
  { id: 2, type: "Accident", location: "Highway 66 Junction, 8km away", time: "5 mins ago", patient: "2 Adults", contact: "+91 8765432109" }
];

const DriverDashboard = () => {
  const { t } = useTranslation();
  const [status, setStatus] = useState('active'); // active, busy, offline
  const [emergencies, setEmergencies] = useState(defaultEmergencies);
  const [acceptedId, setAcceptedId] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-[#050508]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{t('driver.title')}</h1>
            <p className="text-slate-400">{t('driver.welcome')}</p>
          </div>
          
          <div className="flex items-center gap-3 bg-white/5 p-2 rounded-2xl border border-white/10">
            <button 
              onClick={() => setStatus('active')}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${status === 'active' ? 'bg-resq-green text-white shadow-[0_0_15px_rgba(56,161,105,0.4)]' : 'text-slate-400 hover:text-white'}`}
            >
              {t('driver.available')}
            </button>
            <button 
              onClick={() => setStatus('busy')}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${status === 'busy' ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]' : 'text-slate-400 hover:text-white'}`}
            >
              {t('driver.busy')}
            </button>
            <button 
              onClick={() => setStatus('offline')}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${status === 'offline' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              {t('driver.offline')}
            </button>
          </div>
        </div>

        {status === 'offline' ? (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-16 text-center">
            <ShieldAlert className="w-16 h-16 text-slate-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">{t('driver.offlineTitle')}</h2>
            <p className="text-slate-400">{t('driver.offlineMessage')}</p>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-resq-red animate-pulse"></span>
              {t('driver.nearbyEmergencies')}
            </h2>
            
            <div className="grid gap-6">
              {emergencies.map((em) => (
                <motion.div 
                  key={em.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-white/5 border ${acceptedId === em.id ? 'border-resq-green/50 shadow-[0_0_30px_rgba(56,161,105,0.15)] bg-resq-green/5' : 'border-white/10'} rounded-3xl p-6 md:p-8 transition-all`}
                >
                  <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-xl ${acceptedId === em.id ? 'bg-resq-green/20 text-resq-green' : 'bg-resq-red/20 text-resq-red'}`}>
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{em.type}</h3>
                          <p className="text-sm text-slate-400">{em.time}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mt-6">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                          <p className="text-slate-300">{em.location}</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <Phone className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                          <p className="text-slate-300">{em.contact}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-end min-w-[200px]">
                      {acceptedId === em.id ? (
                        <div className="space-y-3">
                          <button className="w-full py-3 bg-resq-blue hover:bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                            <Navigation className="w-5 h-5" /> {t('driver.navigate')}
                          </button>
                          <button 
                            onClick={() => {
                              setAcceptedId(null);
                              setEmergencies(emergencies.filter(e => e.id !== em.id));
                            }}
                            className="w-full py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-bold transition-colors"
                          >
                            {t('driver.markCompleted')}
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => {
                            setAcceptedId(em.id);
                            setStatus('busy');
                          }}
                          disabled={acceptedId !== null}
                          className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${acceptedId !== null ? 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5' : 'bg-resq-green hover:bg-green-500 text-white shadow-[0_0_20px_rgba(56,161,105,0.3)]'}`}
                        >
                          <CheckCircle className="w-5 h-5" /> {t('driver.acceptRequest')}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {emergencies.length === 0 && (
                <div className="text-center p-12 bg-white/5 border border-white/10 rounded-3xl">
                  <p className="text-slate-400">{t('driver.noEmergencies')}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DriverDashboard;
