import { Linkedin, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-ieee-navy text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold font-heading mb-4">IEEE CS SB Jain</h3>
            <p className="text-gray-300 text-sm mb-4">
              Advancing Technology for Humanity.
              SB Jain Institute of Technology, Management & Research, Nagpur.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="/events" className="hover:text-white transition-colors">Events</a></li>
              <li><a href="/team" className="hover:text-white transition-colors">Our Team</a></li>
              <li><a href="/gallery" className="hover:text-white transition-colors">Gallery</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all">
                <Instagram size={20} />
              </a>
              <a href="mailto:contact@ieeesbjain.com" className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all">
                <Mail size={20} />
              </a>
            </div>
            <p className="text-gray-300 text-sm">contact@ieeesbjain.com</p>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} IEEE Computer Society - SB Jain Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
