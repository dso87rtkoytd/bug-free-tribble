import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '首页', href: '/' },
    { name: '平台', href: '/platform' },
    { name: '功能', href: '/function' },
    { name: '流程', href: '/flow' },
    { name: '作品', href: '/works' },
    { name: '关于', href: '/about' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    if (href.startsWith('/')) return location.pathname === href;
    return false;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass-card shadow-lg shadow-primary-500/10' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-shadow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold gradient-text">AIEDU</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium relative group transition-colors duration-300 ${
                  isActive(link.href) ? 'text-primary-400' : 'text-dark-200 hover:text-primary-400'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-300 ${
                  isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="px-4 py-2 text-dark-200 hover:text-white transition-colors text-sm font-medium">
              登录
            </button>
            <button className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-primary-500/30 transform hover:scale-105 transition-all duration-300">
              免费试用
            </button>
          </div>

          <button
            className="md:hidden text-dark-200 hover:text-primary-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 glass-card rounded-lg p-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`py-2 text-sm font-medium transition-colors ${
                    isActive(link.href) ? 'text-primary-400' : 'text-dark-200 hover:text-primary-400'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="border-t border-dark-700 pt-4 flex flex-col gap-3">
                <button className="px-4 py-2 text-dark-200 hover:text-white transition-colors text-sm font-medium">
                  登录
                </button>
                <button className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-medium text-sm">
                  免费试用
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
