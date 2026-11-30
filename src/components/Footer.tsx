import { CheckCircle2, ShieldCheck, UserCheck, HeartHandshake, HeadphonesIcon } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-[10px] text-gray-400">
          <p>&copy; {new Date().getFullYear()} Siam Noir - Thai Spa & Massage. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
