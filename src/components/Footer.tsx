import { Link } from "react-router-dom";
import { GraduationCap, Phone, Mail, MapPin, Instagram, Facebook, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-emerald-600 p-2 rounded-xl">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Алтын Бешик <span className="text-emerald-500">IT</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Баткендеги заманбап IT академиясы. Биз келечектин адистерин даярдайбыз жана жаштардын өнүгүүсүнө салым кошобуз.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/altynbeshik.it/" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-lg hover:bg-emerald-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://t.me/+996702952200" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-lg hover:bg-emerald-600 transition-colors">
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Биздин барактар</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-emerald-500 transition-colors">Башкы бет</Link></li>
              <li><Link to="/courses" className="hover:text-emerald-500 transition-colors">Курстар</Link></li>
              <li><Link to="/about" className="hover:text-emerald-500 transition-colors">Биз жөнүндө</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">Байланыш</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-semibold mb-6">Популярдуу курстар</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/courses" className="hover:text-emerald-500 transition-colors">Frontend (React)</Link></li>
              <li><Link to="/courses" className="hover:text-emerald-500 transition-colors">Backend (Node.js)</Link></li>
              <li><Link to="/courses" className="hover:text-emerald-500 transition-colors">Python (Django)</Link></li>
              <li><Link to="/courses" className="hover:text-emerald-500 transition-colors">Графикалык дизайн</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Байланыш</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Баткен шаары, Алтын Бешик а/а</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>+996 702 952 200</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>ajbeknabiev90@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-xs">
          <p>© {new Date().getFullYear()} Алтын Бешик IT Academy. Бардык укуктар корголгон.</p>
        </div>
      </div>
    </footer>
  );
}
