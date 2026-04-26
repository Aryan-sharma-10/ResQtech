import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Clock, HeartPulse, BarChart3, MapPin, Zap, Menu, X } from 'lucide-react';
import { useTranslation } from '../i18n/i18n';

const Landing = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const villageCanvasRef = useRef(null);
  const fogCanvasRef = useRef(null);
  const containerRef = useRef(null);
  const animFrameRef = useRef(null);
  const imgRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastMouseRef = useRef({ x: -1000, y: -1000 });
  const trailRef = useRef([]); // Store trail of cursor positions

  // Load the village image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      setImageLoaded(true);
    };
    img.src = '/village-bg.png';
  }, []);

  // Setup canvases and animation loop
  useEffect(() => {
    if (!imageLoaded || !imgRef.current) return;

    const container = containerRef.current;
    const villageCanvas = villageCanvasRef.current;
    const fogCanvas = fogCanvasRef.current;
    if (!villageCanvas || !fogCanvas || !container) return;

    const vCtx = villageCanvas.getContext('2d');
    const fCtx = fogCanvas.getContext('2d');

    const drawVillage = (w, h) => {
      const img = imgRef.current;
      const imgAspect = img.width / img.height;
      const canvasAspect = w / h;
      let drawW, drawH, drawX, drawY;

      if (canvasAspect > imgAspect) {
        drawW = w;
        drawH = w / imgAspect;
        drawX = 0;
        drawY = (h - drawH) / 2;
      } else {
        drawH = h;
        drawW = h * imgAspect;
        drawX = (w - drawW) / 2;
        drawY = 0;
      }

      vCtx.fillStyle = '#1a1a2e';
      vCtx.fillRect(0, 0, w, h);
      vCtx.drawImage(img, drawX, drawY, drawW, drawH);
    };

    const fillFog = (w, h) => {
      // Fill with white fog
      fCtx.globalCompositeOperation = 'source-over';
      fCtx.fillStyle = 'rgba(240, 238, 245, 1)';
      fCtx.fillRect(0, 0, w, h);
    };

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      villageCanvas.width = w;
      villageCanvas.height = h;
      fogCanvas.width = w;
      fogCanvas.height = h;

      drawVillage(w, h);
      fillFog(w, h);
      trailRef.current = [];
    };

    resize();
    window.addEventListener('resize', resize);

    // Mouse tracking — push to trail for instant response
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Interpolate between last position and current for smooth trails
      const last = lastMouseRef.current;
      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const steps = Math.max(1, Math.floor(dist / 4));

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        trailRef.current.push({
          x: last.x + dx * t,
          y: last.y + dy * t,
          time: performance.now()
        });
      }

      lastMouseRef.current = { x, y };
    };

    const handleMouseLeave = () => {
      lastMouseRef.current = { x: -1000, y: -1000 };
    };

    // Touch support
    const handleTouchMove = (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      const rect = container.getBoundingClientRect();
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      const last = lastMouseRef.current;
      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const steps = Math.max(1, Math.floor(dist / 4));

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        trailRef.current.push({
          x: last.x + dx * t,
          y: last.y + dy * t,
          time: performance.now()
        });
      }

      lastMouseRef.current = { x, y };
    };

    const handleTouchEnd = () => {
      lastMouseRef.current = { x: -1000, y: -1000 };
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);

    // Animation loop — GPU-accelerated fog clearing
    const animate = () => {
      const w = fogCanvas.width;
      const h = fogCanvas.height;
      const now = performance.now();
      const revealRadius = 100;
      const fogRecoverTime = 2500; // ms before fog starts recovering
      const fogRecoverDuration = 3000; // ms to fully recover

      // Step 1: Recover fog slowly — draw a thin white layer over the whole canvas
      fCtx.globalCompositeOperation = 'source-over';
      fCtx.fillStyle = 'rgba(240, 238, 245, 0.012)';
      fCtx.fillRect(0, 0, w, h);

      // Step 2: Erase fog at trail positions (instant clear)
      if (trailRef.current.length > 0) {
        fCtx.globalCompositeOperation = 'destination-out';

        for (const point of trailRef.current) {
          const age = now - point.time;

          if (age < fogRecoverTime) {
            // Still fresh — full erase
            const gradient = fCtx.createRadialGradient(point.x, point.y, 0, point.x, point.y, revealRadius);
            gradient.addColorStop(0, 'rgba(0,0,0,1)');
            gradient.addColorStop(0.6, 'rgba(0,0,0,0.8)');
            gradient.addColorStop(1, 'rgba(0,0,0,0)');
            fCtx.fillStyle = gradient;
            fCtx.fillRect(point.x - revealRadius, point.y - revealRadius, revealRadius * 2, revealRadius * 2);
          }
        }

        // Remove old trail points that have fully recovered
        trailRef.current = trailRef.current.filter(p => now - p.time < fogRecoverTime + fogRecoverDuration);
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [imageLoaded]);

  const navButtons = [
    { label: t('landingNav.sosEmergency'), path: '/sos', style: 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-lg shadow-red-500/30', icon: HeartPulse },
    { label: t('landingNav.registerVehicle'), path: '/register', style: 'bg-gray-800/80 hover:bg-gray-800 text-white border border-gray-700/50', icon: Shield },
    { label: t('landingNav.driverPanel'), path: '/driver', style: 'bg-gray-800/80 hover:bg-gray-800 text-white border border-gray-700/50', icon: Zap },
    { label: t('landingNav.adminDashboard'), path: '/admin', style: 'bg-gray-800/80 hover:bg-gray-800 text-white border border-gray-700/50', icon: BarChart3 },
    { label: t('landingNav.liveMap'), path: '/map', style: 'bg-gray-800/80 hover:bg-gray-800 text-white border border-gray-700/50', icon: MapPin },
  ];

  const mobileNavButtons = [
    { label: t('landingNav.sosEmergency'), path: '/sos', style: 'bg-gradient-to-r from-red-600 to-red-500 text-white', icon: HeartPulse },
    { label: t('landingNav.registerVehicle'), path: '/register', style: 'bg-gray-800/80 text-white', icon: Shield },
    { label: t('landingNav.driverPanel'), path: '/driver', style: 'bg-gray-800/80 text-white', icon: Zap },
    { label: t('landingNav.adminDashboard'), path: '/admin', style: 'bg-gray-800/80 text-white', icon: BarChart3 },
    { label: t('landingNav.liveMap'), path: '/map', style: 'bg-gray-800/80 text-white', icon: MapPin },
  ];

  return (
    <div className="relative w-full min-h-[200vh] bg-white selection:bg-resq-red/30">
      {/* Sticky Canvas Section */}
      <div className="sticky top-0 w-full h-screen z-0">
        <div ref={containerRef} className="absolute inset-0">
          {/* Village layer */}
          <canvas ref={villageCanvasRef} className="absolute inset-0 w-full h-full" />
          {/* Fog layer on top */}
          <canvas ref={fogCanvasRef} className="absolute inset-0 w-full h-full" />
        </div>

        {/* TOP NAVIGATION BUTTONS */}
        <div className="absolute top-0 left-0 right-0 z-50">
          <nav className="w-full px-4 md:px-8 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-2"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30">
                  <HeartPulse className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-heading font-bold text-gray-800 tracking-wide drop-shadow-sm">
                  Res<span className="text-resq-red">Q</span>tech
                </span>
              </motion.div>

              {/* Desktop Nav Buttons */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden md:flex items-center gap-3"
              >
                {navButtons.map((btn, i) => (
                  <motion.button
                    key={btn.path}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    onClick={() => navigate(btn.path)}
                    className={`px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all duration-300 backdrop-blur-md ${btn.style}`}
                  >
                    <btn.icon className="w-4 h-4" />
                    {btn.label}
                  </motion.button>
                ))}
              </motion.div>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-gray-800 p-2 rounded-lg bg-gray-200/60 backdrop-blur-md border border-gray-300/50"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Nav Menu */}
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="md:hidden mt-4 p-4 rounded-2xl bg-white/80 backdrop-blur-xl border border-gray-200 flex flex-col gap-3 shadow-xl"
              >
                {mobileNavButtons.map((btn) => (
                  <button
                    key={btn.path}
                    onClick={() => { navigate(btn.path); setMobileMenuOpen(false); }}
                    className={`px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 transition-all ${btn.style}`}
                  >
                    <btn.icon className="w-4 h-4" />
                    {btn.label}
                  </button>
                ))}
              </motion.div>
            )}
          </nav>
        </div>

        {/* SOS Button - Centered on hero */}
        <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: 'spring', bounce: 0.5, delay: 0.5 }}
            className="pointer-events-auto"
          >
            <div className="relative inline-block group">
              <div className="absolute -inset-6 bg-resq-red/30 rounded-full animate-pulse-ring blur-2xl opacity-50 pointer-events-none"></div>
              <div className="absolute -inset-3 bg-red-600/40 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <button
                onClick={() => navigate('/sos')}
                className="relative bg-gradient-to-br from-red-600 to-resq-red text-white w-32 h-32 md:w-40 md:h-40 rounded-full font-black text-3xl md:text-4xl flex items-center justify-center shadow-[0_0_60px_rgba(229,62,62,0.5)] border border-red-400/30 overflow-hidden transform group-hover:scale-110 transition-all duration-300 cursor-pointer"
              >
                <span className="relative z-10 tracking-widest drop-shadow-lg">{t('common.sos')}</span>
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-y-full group-hover:translate-y-[-100%] transition-transform duration-700 ease-in-out"></div>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Gradient fade at bottom of hero for seamless scroll */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050508] to-transparent pointer-events-none z-30"></div>
      </div>

      {/* Content Section — Scrolls over the sticky canvas */}
      <div className="relative z-20 w-full bg-[#050508]/95 backdrop-blur-xl border-t border-white/5">

        {/* Stats Section */}
        <section className="py-20 max-w-7xl mx-auto px-4 w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 text-center">
            {[
              { label: t('landing.stats.livesSaved'), value: t('landing.stats.livesSavedValue'), color: 'text-blue-400', icon: HeartPulse },
              { label: t('landing.stats.vehiclesActive'), value: t('landing.stats.vehiclesActiveValue'), color: 'text-resq-green', icon: Zap },
              { label: t('landing.stats.villagesCovered'), value: t('landing.stats.villagesCoveredValue'), color: 'text-blue-400', icon: MapPin },
              { label: t('landing.stats.avgResponse'), value: t('landing.stats.avgResponseValue'), color: 'text-resq-green', icon: Clock }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-8 rounded-3xl border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md"
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-4 opacity-60`} />
                <div className={`text-4xl md:text-5xl font-black mb-3 ${stat.color} drop-shadow-lg`}>{stat.value}</div>
                <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 w-full relative">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-center mb-24 tracking-tight text-white"
          >
            {t('landing.features.heading')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-resq-red to-red-500">{t('landing.features.headingHighlight')}</span> {t('landing.features.headingSuffix')}
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            {[
              {
                icon: HeartPulse, iconColor: 'text-resq-red', bg: 'bg-resq-red/10',
                title: t('landing.features.step1Title'),
                desc: t('landing.features.step1Desc')
              },
              {
                icon: Clock, iconColor: 'text-blue-400', bg: 'bg-blue-400/10',
                title: t('landing.features.step2Title'),
                desc: t('landing.features.step2Desc')
              },
              {
                icon: Shield, iconColor: 'text-resq-green', bg: 'bg-resq-green/10',
                title: t('landing.features.step3Title'),
                desc: t('landing.features.step3Desc')
              }
            ].map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="group flex flex-col items-center text-center p-10 rounded-[2rem] hover:bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className={`w-24 h-24 ${feat.bg} rounded-3xl flex items-center justify-center mb-8 transform group-hover:-translate-y-3 transition-transform duration-500 shadow-xl relative z-10`}>
                  <feat.icon className={`w-12 h-12 ${feat.iconColor}`} strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white relative z-10">{feat.title}</h3>
                <p className="text-slate-400 leading-relaxed font-light text-lg relative z-10">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Data Insights Section */}
        <section className="py-24 max-w-7xl mx-auto px-4 w-full">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-center mb-6 tracking-tight text-white"
          >
            {t('landing.analytics.heading')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-resq-blue">{t('landing.analytics.headingHighlight')}</span>
          </motion.h2>
          <p className="text-center text-slate-400 mb-16 max-w-xl mx-auto">{t('landing.analytics.subtitle')}</p>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
            >
              <BarChart3 className="w-10 h-10 text-resq-blue mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{t('landing.analytics.responseTrends')}</h3>
              <p className="text-slate-400 text-sm mb-6">{t('landing.analytics.responseTrendsDesc')}</p>
              <button onClick={() => navigate('/admin')} className="text-resq-blue hover:text-blue-300 font-semibold text-sm transition-colors">
                {t('landing.analytics.viewDashboard')}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
            >
              <MapPin className="w-10 h-10 text-resq-red mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{t('landing.analytics.hotspotAnalysis')}</h3>
              <p className="text-slate-400 text-sm mb-6">{t('landing.analytics.hotspotAnalysisDesc')}</p>
              <button onClick={() => navigate('/map')} className="text-resq-blue hover:text-blue-300 font-semibold text-sm transition-colors">
                {t('landing.analytics.openLiveMap')}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
            >
              <Zap className="w-10 h-10 text-resq-green mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{t('landing.analytics.fleetIntelligence')}</h3>
              <p className="text-slate-400 text-sm mb-6">{t('landing.analytics.fleetIntelligenceDesc')}</p>
              <button onClick={() => navigate('/admin')} className="text-resq-blue hover:text-blue-300 font-semibold text-sm transition-colors">
                {t('landing.analytics.fleetOverview')}
              </button>
            </motion.div>
          </div>
        </section>

        {/* Footer spacing */}
        <div className="h-24"></div>
      </div>
    </div>
  );
};

export default Landing;
