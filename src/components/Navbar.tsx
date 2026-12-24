import { useState } from 'react';
import { Menu, X, Calendar, Flower2, ArrowRight } from 'lucide-react';
import ReliableImage from './ReliableImage';
import { IMAGES } from '../lib/images';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`fixed w-full z-50 ${isOpen ? '' : 'bg-white/90 backdrop-blur-md border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <ReliableImage
              asset={IMAGES.logo}
              alt="Siam Noir Logo"
              className="h-14 md:h-16 w-auto"
              pictureClassName="inline-block"
              priority
              isLogo
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-[#1a432b] text-[10px] font-semibold border-b-2 border-[#1a432b] pb-1 uppercase tracking-wider">Home</a>
            <a href="#about" className="text-gray-600 hover:text-[#1a432b] text-[10px] font-medium transition-colors uppercase tracking-wider">About Us</a>
            <a href="#services" className="text-gray-600 hover:text-[#1a432b] text-[10px] font-medium transition-colors uppercase tracking-wider">Services</a>
            <a href="#packages" className="text-gray-600 hover:text-[#1a432b] text-[10px] font-medium transition-colors uppercase tracking-wider">Packages</a>
            <a href="#testimonials" className="text-gray-600 hover:text-[#1a432b] text-[10px] font-medium transition-colors uppercase tracking-wider">Gallery</a>
            <a href="#location" className="text-gray-600 hover:text-[#1a432b] text-[10px] font-medium transition-colors uppercase tracking-wider">Contact</a>
            
            <a href="#location" className="bg-[#1a432b] text-white px-6 py-3 rounded-full font-medium hover:bg-[#122e1d] transition-colors flex items-center gap-2 text-[10px] uppercase tracking-wider">
              <span>Book Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#1a432b]">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 w-screen h-[100dvh] z-[100] bg-[#111111] flex flex-col overflow-hidden">
          {/* Background Texture/Image */}
          <div className="absolute inset-0 z-0 opacity-30">
            <ReliableImage
              asset={IMAGES.spaRoyal}
              alt="Spa Background"
              className="w-full h-full object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/80 via-[#111111]/90 to-[#111111]"></div>
          </div>
          
          {/* Close Button */}
          <div className="relative z-10 flex justify-end p-6">
            <button onClick={closeMenu} className="text-[#c2a265] p-2 hover:opacity-80 transition-opacity">
              <X size={32} strokeWidth={1} />
            </button>
          </div>
          
          {/* Logo & Divider */}
          <div className="relative z-10 flex flex-col items-center mt-2 mb-10 px-6">
            <ReliableImage
              asset={IMAGES.logo}
              alt="Siam Noir Logo"
              className="h-16 w-auto drop-shadow-2xl brightness-0 invert"
              pictureClassName="inline-block"
              style={{ filter: 'brightness(0) invert(1)' }}
              priority
              isLogo
            />
            
            <div className="mt-8 flex items-center justify-center gap-3">
              <div className="w-16 h-[1px] bg-[#c2a265]/40"></div>
              <div className="w-2.5 h-2.5 rotate-45 border border-[#c2a265] flex items-center justify-center">
                <div className="w-1 h-1 bg-[#c2a265] rounded-full"></div>
              </div>
              <div className="w-16 h-[1px] bg-[#c2a265]/40"></div>
            </div>
          </div>
          
          {/* Menu Items */}
          <div className="relative z-10 flex-1 px-10 flex flex-col gap-8 overflow-y-auto pb-4">
            <a href="#" onClick={closeMenu} className="flex items-center gap-4 text-[#c2a265] font-semibold tracking-widest text-sm uppercase">
              <div className="w-6 h-[2px] bg-[#c2a265]"></div>
              HOME
            </a>
            <a href="#about" onClick={closeMenu} className="flex items-center gap-4 text-white hover:text-[#c2a265] transition-colors font-medium tracking-widest text-sm uppercase pl-10">
              ABOUT US
            </a>
            <a href="#services" onClick={closeMenu} className="flex items-center gap-4 text-white hover:text-[#c2a265] transition-colors font-medium tracking-widest text-sm uppercase pl-10">
              SERVICES
            </a>
            <a href="#packages" onClick={closeMenu} className="flex items-center gap-4 text-white hover:text-[#c2a265] transition-colors font-medium tracking-widest text-sm uppercase pl-10">
              PACKAGES
            </a>
            <a href="#testimonials" onClick={closeMenu} className="flex items-center gap-4 text-white hover:text-[#c2a265] transition-colors font-medium tracking-widest text-sm uppercase pl-10">
              GALLERY
            </a>
            <a href="#location" onClick={closeMenu} className="flex items-center gap-4 text-white hover:text-[#c2a265] transition-colors font-medium tracking-widest text-sm uppercase pl-10">
              CONTACT
            </a>
          </div>

          {/* Bottom Section */}
          <div className="relative z-10 px-8 pb-10 mt-auto">
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#c2a265]/30 to-transparent mb-8"></div>
            
            <a href="#location" onClick={closeMenu} className="bg-[#c2a265] text-[#111] rounded-2xl py-4 flex items-center justify-center gap-3 font-bold tracking-wider text-sm mb-6 hover:bg-[#d4b475] transition-colors shadow-[0_0_20px_rgba(194,162,101,0.2)]">
              <Calendar size={20} />
              BOOK NOW
            </a>
            
            <a href="#services" onClick={closeMenu} className="flex items-center justify-center gap-3 text-white text-xs font-semibold tracking-wider uppercase hover:text-[#c2a265] transition-colors group">
              <Flower2 size={16} className="text-[#c2a265] group-hover:rotate-45 transition-transform" />
              DISCOVER OUR SERVICES
              <ArrowRight size={16} className="text-[#c2a265] group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
