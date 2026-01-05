import { Linkedin, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="pt-12 pb-6" style={{ backgroundColor: '#FFDB58' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold font-heading mb-4 text-ieee-navy">IEEE CS SB Jain</h3>
            <p className="text-ieee-gray text-sm mb-4">
              Advancing Technology for Humanity.
              SB Jain Institute of Technology, Management & Research, Nagpur.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-ieee-navy">Quick Links</h4>
            <ul className="space-y-2 text-ieee-gray text-sm">
              <li><Link to="/events" className="hover:text-ieee-navy transition-colors">Events</Link></li>
              <li><Link to="/team" className="hover:text-ieee-navy transition-colors">Our Team</Link></li>
              <li><Link to="/gallery" className="hover:text-ieee-navy transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-ieee-navy transition-colors">About Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4 text-ieee-navy">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="bg-ieee-navy/10 p-2 rounded-full hover:bg-ieee-navy/20 transition-all text-ieee-navy">
                <Linkedin size={20} />
              </a>
              <a href="#" className="bg-ieee-navy/10 p-2 rounded-full hover:bg-ieee-navy/20 transition-all text-ieee-navy">
                <Instagram size={20} />
              </a>
              <a href="mailto:contact@ieeesbjain.com" className="bg-ieee-navy/10 p-2 rounded-full hover:bg-ieee-navy/20 transition-all text-ieee-navy">
                <Mail size={20} />
              </a>
            </div>
            <p className="text-ieee-gray text-sm">contact@ieeesbjain.com</p>
          </div>
        </div>
        
        <div className="border-t border-ieee-navy/10 pt-6 text-center text-sm text-ieee-gray">
          <p>&copy; {new Date().getFullYear()} IEEE Computer Society - SB Jain Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
