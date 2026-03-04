import { motion } from "motion/react";
import { GraduationCap, Users, Target, Heart, Rocket, Award } from "lucide-react";

export default function About() {
  return (
    <div id="about-page" className="pt-32 pb-24">
      {/* Hero Section */}
      <section id="history" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 mb-8 leading-tight">
              Биздин <br />
              <span className="text-emerald-600">тарыхыбыз</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Алтын Бешик IT Academy 2025-жылы Баткен шаарында негизделген. Биздин максат — региондогу санариптик ажырымды жоюу жана жаштарга заманбап билим берүү.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-black text-emerald-600 mb-2">1+</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-wider">Жылдык тажрыйба</div>
              </div>
              <div>
                <div className="text-4xl font-black text-emerald-600 mb-2">10+</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-wider">Профессионал менторлор</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl shadow-emerald-100 aspect-square">
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80"
                alt="Academy Team"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100"
            >
              <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Target className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-6">Биздин Миссия</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Баткен жаштарына дүйнөлүк деңгээлдеги IT билимди жеткиликтүү кылуу жана алардын потенциалын ачууга жардам берүү. Биз ар бир окуучунун ийгилигине жоопкерчиликтүүбүз.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-12 rounded-[3rem] shadow-xl border border-gray-100"
            >
              <div className="bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Heart className="w-8 h-8 text-amber-600" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-6">Биздин Көрүнүш</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Кыргызстандын түштүгүндөгү эң алдыңкы технологиялык борборго айлануу жана миңдеген жаштарды IT тармагына тартуу аркылуу өлкөнүн экономикасына салым кошуу.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-gray-900 mb-6">Биздин команда</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Биздин менторлор — өз ишин сүйгөн жана чоң тажрыйбасы бар профессионалдар.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Азамат Ибраимов", role: "Frontend Mentor", img: "https://www.svgrepo.com/show/506667/person.svg" },
              { name: "Айпери Кадырова", role: "Design Mentor", img: "https://www.svgrepo.com/show/506667/person.svg" },
              { name: "Бакыт Токтогулов", role: "Backend Mentor", img: "https://www.svgrepo.com/show/506667/person.svg" },
              { name: "Нурлан Садыков", role: "Python Mentor", img: "https://www.svgrepo.com/show/506667/person.svg" },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative rounded-4xl overflow-hidden mb-6 aspect-4/5 shadow-lg">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-emerald-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
