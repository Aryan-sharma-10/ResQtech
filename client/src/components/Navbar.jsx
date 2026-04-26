import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { useTranslation } from '../i18n/i18n';

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <nav className="sticky top-0 z-50 bg-resq-navy/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Activity className="h-8 w-8 text-resq-red animate-pulse" />
            <span className="font-heading font-bold text-2xl tracking-wider text-white">ResQ<span className="text-resq-red">tech</span></span>
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-resq-blue transition-colors">{t('common.home')}</Link>
            <Link to="/map" className="hover:text-resq-blue transition-colors">{t('common.liveMap')}</Link>
            <Link to="/register" className="hover:text-resq-blue transition-colors">{t('common.registerVehicle')}</Link>
            <Link to="/driver" className="hover:text-resq-blue transition-colors">{t('common.driverLogin')}</Link>
            <Link to="/admin" className="hover:text-resq-blue transition-colors">{t('common.admin')}</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
