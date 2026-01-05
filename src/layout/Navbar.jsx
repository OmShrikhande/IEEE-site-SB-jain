import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Team', path: '/team' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="shadow-md sticky top-0 z-50" style={{ backgroundColor: '#FFDB58' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-ieee-navy rounded-full flex items-center justify-center text-white font-bold text-xs">
                IEEE
              </div>
              <div className="hidden md:block">
                <h1 className="text-ieee-navy font-bold text-lg leading-tight">IEEE CS</h1>
                <p className="text-ieee-gray text-xs">SB Jain Institute</p>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-ieee-navy border-b-2 border-ieee-navy'
                      : 'text-ieee-navy hover:text-ieee-navy/80'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <a
              href="#join"
              className="bg-ieee-navy text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all"
            >
              Join IEEE
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-ieee-navy hover:text-ieee-navy/80 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-ieee-navy/20" style={{ backgroundColor: '#FFDB58' }}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? 'text-ieee-navy bg-white/10'
                      : 'text-ieee-navy hover:text-ieee-navy/80 hover:bg-white/10'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
