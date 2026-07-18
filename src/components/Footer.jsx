import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'Youtube' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/d07f8ba554fe6752b0ad69135af627ac.jpg" alt="Millions for Missions Logo" className="h-10 mr-3" />
              <span className="text-xl font-bold">Millions for Missions</span>
            </Link>
          </div>
          
          <div className="col-span-1">
            <span className="font-semibold uppercase tracking-wider text-gray-400">Quick Links</span>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about-us" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/our-mission" className="hover:text-primary transition-colors">Our Mission</Link></li>
              <li><Link to="/donate" className="hover:text-primary transition-colors">Get Involved</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <span className="font-semibold uppercase tracking-wider text-gray-400">Legal</span>
            <ul className="mt-4 space-y-2">
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Use</Link></li>
              <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          
          <div className="col-span-2 md:col-span-1">
             <span className="font-semibold uppercase tracking-wider text-gray-400">Follow Us</span>
            <div className="flex mt-4 space-x-4">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} aria-label={link.label} className="text-gray-400 hover:text-primary transition-colors">
                  <link.icon size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
          <p>© 2025 Millions for Missions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;