import { Link, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import LoginButton from './LoginButton';
import { Menu, X, UtensilsCrossed, Plus } from 'lucide-react';
import { useState } from 'react';
import { SiFacebook, SiX, SiInstagram } from 'react-icons/si';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: isAdmin } = useIsCallerAdmin();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAuthenticated = !!identity;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b-2 border-red-200 dark:border-red-800 shadow-sm">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <UtensilsCrossed className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Food Delivery
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <Button
                variant="ghost"
                onClick={() => navigate({ to: '/restaurants' })}
                className="text-red-700 hover:text-orange-600 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950 font-medium"
              >
                Restaurants
              </Button>
              {isAdmin && (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => navigate({ to: '/admin/add-restaurant' })}
                    className="text-red-700 hover:text-orange-600 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950 font-medium"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Restaurant
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => navigate({ to: '/admin/add-menu-item' })}
                    className="text-red-700 hover:text-orange-600 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950 font-medium"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Menu Item
                  </Button>
                </>
              )}
              <LoginButton />
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-red-700 dark:text-red-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-red-200 dark:border-red-800 pt-4">
              <Button
                variant="ghost"
                onClick={() => {
                  navigate({ to: '/restaurants' });
                  setMobileMenuOpen(false);
                }}
                className="w-full justify-start text-red-700 hover:text-orange-600 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950"
              >
                Restaurants
              </Button>
              {isAdmin && (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      navigate({ to: '/admin/add-restaurant' });
                      setMobileMenuOpen(false);
                    }}
                    className="w-full justify-start text-red-700 hover:text-orange-600 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Restaurant
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      navigate({ to: '/admin/add-menu-item' });
                      setMobileMenuOpen(false);
                    }}
                    className="w-full justify-start text-red-700 hover:text-orange-600 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Menu Item
                  </Button>
                </>
              )}
              <div className="pt-2">
                <LoginButton />
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-red-900 to-orange-900 dark:from-red-950 dark:to-orange-950 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-xl font-bold mb-4">Food Delivery Platform</h3>
              <p className="text-red-100">
                Your trusted companion for discovering delicious cuisines and exploring restaurant menus.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-red-100 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/restaurants" className="text-red-100 hover:text-white transition-colors">
                    Restaurants
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
              <div className="flex gap-4">
                <a href="#" className="text-red-100 hover:text-white transition-colors">
                  <SiFacebook className="w-6 h-6" />
                </a>
                <a href="#" className="text-red-100 hover:text-white transition-colors">
                  <SiX className="w-6 h-6" />
                </a>
                <a href="#" className="text-red-100 hover:text-white transition-colors">
                  <SiInstagram className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-red-800 text-center text-red-100">
            <p>
              © {new Date().getFullYear()} Food Delivery Platform. Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'food-delivery'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline font-semibold"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
