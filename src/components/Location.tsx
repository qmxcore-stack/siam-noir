import { MapPin, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Text Content */}
          <div className="mb-12 w-full">
            <p className="text-[#c2a265] font-semibold tracking-widest uppercase text-xs mb-4">Our Location</p>
            <h2 className="text-3xl md:text-4xl font-serif text-[#1a432b] mb-6">Visit Siam Noir</h2>
            <p className="text-sm text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Take a break from the hustle and bustle of the city. Our spa is strategically located and easy to find in the heart of Subang Jaya.
            </p>
            
            {/* Location Gallery */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-12">
              <div className="rounded-[2rem] overflow-hidden shadow-lg h-64 md:h-72 border-[6px] border-white relative group">
                <img 
                  src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/13650f83-e61a-4aef-9e7b-eca9a47438de-1.png" 
                  alt="Siam Noir Ambiance 1" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="rounded-[2rem] overflow-hidden shadow-lg h-64 md:h-72 border-[6px] border-white relative group md:-translate-y-4">
                <img 
                  src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/5d1833fe-8304-4b3d-a579-2fffab2fa4e6.png" 
                  alt="Siam Noir Ambiance 2" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <div className="rounded-[2rem] overflow-hidden shadow-lg h-64 md:h-72 border-[6px] border-white relative group">
                <img 
                  src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/902b29c4-f410-493b-a53e-984a778ede15.png" 
                  alt="Siam Noir Ambiance 3" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 mb-10 p-8 bg-[#faf9f6] rounded-2xl border border-gray-100 w-full max-w-xl mx-auto">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm text-[#1a432b] mb-2">
                <MapPin size={32} />
              </div>
              <div>
                <h4 className="font-bold text-[#1a432b] text-base mb-3">Full Address</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Siam Noir<br />
                  No. 94-1, Jalan SS15/4,<br />
                  Subang Jaya, 47500 Selangor.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <a 
                href="https://maps.google.com/?q=No.94-1,+Jalan+SS15/4,+Subang+Jaya,+47500+Selangor" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1a432b] text-white px-8 py-4 rounded-full font-bold tracking-wider text-xs hover:bg-[#0f291a] transition-colors"
              >
                <MapPin size={18} /> Open in Google Maps
              </a>
              <a 
                href="https://www.waze.com/ul?q=Jalan%20SS15/4%20Subang%20Jaya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#c2a265] text-white px-8 py-4 rounded-full font-bold tracking-wider text-xs hover:bg-[#b09156] transition-colors shadow-lg shadow-[#c2a265]/20"
              >
                <Navigation size={18} /> Directions on Waze
              </a>
            </div>
          </div>

          {/* Map Embed */}
          <div className="w-full h-[400px] lg:h-[500px] rounded-[2rem] overflow-hidden shadow-xl border-8 border-white">
            <iframe 
              src="https://maps.google.com/maps?q=No.94-1,%20Jalan%20SS15/4%20Subang%20jaya,%2047500%20Selangor&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Siam Noir Location Map"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
