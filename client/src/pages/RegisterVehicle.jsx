import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Truck, User, MapPin, Phone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '../i18n/i18n';

const RegisterVehicle = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    ownerName: '',
    vehicleType: '',
    numberPlate: '',
    phone: '',
    location: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ ownerName: '', vehicleType: '', numberPlate: '', phone: '', location: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-[#050508] relative overflow-hidden flex items-center justify-center">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-resq-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-resq-red/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl relative z-10"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-resq-blue/20 rounded-2xl">
              <Truck className="w-8 h-8 text-resq-blue" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">{t('register.title')}</h1>
              <p className="text-slate-400 mt-1">{t('register.subtitle')}</p>
            </div>
          </div>

          {submitted ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <div className="w-20 h-20 bg-resq-green/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-resq-green" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{t('register.successTitle')}</h2>
              <p className="text-slate-400">{t('register.successMessage')}</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">{t('register.ownerName')}</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-resq-blue/50 focus:ring-1 focus:ring-resq-blue/50 transition-all"
                      placeholder={t('register.placeholders.ownerName')}
                      value={formData.ownerName}
                      onChange={(e) => setFormData({...formData, ownerName: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">{t('register.phoneNumber')}</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-resq-blue/50 focus:ring-1 focus:ring-resq-blue/50 transition-all"
                      placeholder={t('register.placeholders.phone')}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">{t('register.vehicleType')}</label>
                  <div className="relative">
                    <Truck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <select 
                      required
                      className="w-full bg-[#0d0d14] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-resq-blue/50 appearance-none"
                      value={formData.vehicleType}
                      onChange={(e) => setFormData({...formData, vehicleType: e.target.value})}
                    >
                      <option value="" disabled>{t('register.selectType')}</option>
                      <option value="ambulance">{t('register.ambulance')}</option>
                      <option value="van">{t('register.van')}</option>
                      <option value="auto">{t('register.auto')}</option>
                      <option value="bike">{t('register.bike')}</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">{t('register.numberPlate')}</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-resq-blue/50 focus:ring-1 focus:ring-resq-blue/50 transition-all"
                      placeholder={t('register.placeholders.numberPlate')}
                      value={formData.numberPlate}
                      onChange={(e) => setFormData({...formData, numberPlate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">{t('register.baseLocation')}</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-resq-blue/50 focus:ring-1 focus:ring-resq-blue/50 transition-all"
                      placeholder={t('register.placeholders.location')}
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-resq-blue to-blue-600 hover:from-blue-500 hover:to-blue-400 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(49,130,206,0.3)] transition-all mt-8"
              >
                {t('register.completeRegistration')}
              </motion.button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterVehicle;
