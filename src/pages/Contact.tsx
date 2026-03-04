import { motion } from "motion/react";
import { Phone, Mail, MapPin, Instagram, Facebook, Send, MessageCircle } from "lucide-react";
import Button from "../components/Button";
import { COURSES } from "../constants";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const course = formData.get("course");
    const message = formData.get("message");

    const text = `Саламатсызбы! Менин атым ${name}. Телефонум: ${phone}. Курс: ${course}. Билдирүү: ${message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/996702952200?text=${encodedText}`, "_blank");
  };

  return (
    <div id="contact-page" className="pt-32 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="contact-header" className="text-center mb-20">
          <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight">Байланышуу</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Суроолоруңуз барбы же катталууну каалайсызбы? Биз ар дайым байланыштабыз!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100 space-y-10">
              <div className="flex items-start gap-6">
                <div className="bg-emerald-50 p-4 rounded-2xl shrink-0">
                  <Phone className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Телефон / WhatsApp</h3>
                  <p className="text-gray-600">+996 702 952 200</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-amber-50 p-4 rounded-2xl shrink-0">
                  <Mail className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Электрондук почта</h3>
                  <p className="text-gray-600">ajbeknabiev90@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="bg-blue-50 p-4 rounded-2xl shrink-0">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Дарек</h3>
                  <p className="text-gray-600">Баткен шаары, Алтын Бешик а/а</p>
                  <p className="text-gray-600">Иштөө убактысы: 09:00 - 18:00</p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-600 p-10 rounded-[3rem] text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Биз социалдык тармактарда</h3>
              <div className="grid grid-cols-2 gap-4">
                <a href="https://www.instagram.com/altynbeshik.it/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-colors">
                  <Instagram className="w-5 h-5" />
                  <span className="font-bold">Instagram</span>
                </a>
                <a href="https://t.me/+996702952200" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-colors">
                  <Send className="w-5 h-5" />
                  <span className="font-bold">Telegram</span>
                </a>
                <a href="https://wa.me/996702952200" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-bold">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100"
            >
              <h2 className="text-3xl font-black text-gray-900 mb-8">Катталуу формасы</h2>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Атыңыз</label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Атыңызды жазыңыз"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Телефон номериңиз</label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="+996 (___) __ __ __"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Курсту тандаңыз</label>
                  <select name="course" required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 outline-none transition-all appearance-none cursor-pointer">
                    <option value="">Курсту тандаңыз</option>
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Кошумча билдирүү (милдеттүү эмес)</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Бизге сурооңуз болсо жазыңыз..."
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-gray-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <Button type="submit" size="lg" className="w-full">Билдирүүнү жөнөтүү</Button>
              </form>
            </motion.div>

            {/* Map */}
            <div id="contact-map" className="mt-12 rounded-[3rem] overflow-hidden h-100 shadow-xl border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3056.883742468165!2d70.8315!3d40.0621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bc933f7c4e5e4b%3A0x4e5e4b7c4e5e4b7c!2sBatken%2C%20Kyrgyzstan!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                title="Academy Location Map"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
