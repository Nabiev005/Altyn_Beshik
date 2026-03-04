import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Users, Rocket, Award, MessageSquare, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import CourseCard from "../components/CourseCard";
import { COURSES, TESTIMONIALS } from "../constants";
import Logo from "../assets/Logo.png";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-100 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-100 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-emerald-200 aspect-square lg:aspect-auto lg:h-150">
                <img
                  src={Logo}
                  alt="Students collaborating"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
              </div>
              
              {/* Stats Overlay */}
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-4xl shadow-xl border border-gray-100 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="bg-amber-100 p-3 rounded-2xl">
                    <Users className="w-8 h-8 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-3xl font-black text-gray-900">500+</div>
                    <div className="text-sm text-gray-500 font-medium">Бүтүрүүчүлөр</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold mb-8">
                <Rocket className="w-4 h-4" />
                <span>Баткендеги №1 IT Академия</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-8">
                Алтын Бешик <br />
                <span className="text-emerald-600 italic">IT Academy</span>
              </h1>
              <p className="text-2xl font-medium text-gray-600 mb-6 italic">
                “Келечекти терметкен билим”
              </p>
              <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
                Биздин миссия — Баткен жаштарына заманбап IT билим берүү жана аларды дүйнөлүк деңгээлдеги адис катары даярдоо.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact">
                  <Button size="lg" className="gap-2">
                    Катталуу <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    Байланышуу
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section id="about-preview" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl font-black text-gray-900 mb-8">Эмне үчүн биз?</h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Практикалык окутуу",
                    desc: "Бизде теория гана эмес, 70% практикалык иштерге басым жасалат.",
                    icon: Rocket
                  },
                  {
                    title: "Жандуу сабактар",
                    desc: "Менторлор менен түздөн-түз байланыш жана суроо-жооптор.",
                    icon: MessageSquare
                  },
                  {
                    title: "Жумушка даярдоо",
                    desc: "Резюме түзүү, интервьюга даярдануу жана стажировка мүмкүнчүлүктөрү.",
                    icon: Award
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="bg-emerald-50 p-4 rounded-2xl h-fit">
                      <item.icon className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-slate-100 rounded-[3rem] p-12 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-2xl font-medium text-gray-800 leading-relaxed italic mb-8">
                    "Алтын Бешик IT Academy — бул жөн гана окуу жай эмес, бул сиздин келечектеги ийгилигиңиздин пайдубалы."
                  </p>
                  <Link to="/about">
                    <Button variant="outline">Кененирээк билүү</Button>
                  </Link>
                </div>
                <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section id="courses-preview" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-4">Биздин курстар</h2>
              <p className="text-gray-600 max-w-xl">
                Өзүңүзгө жаккан багытты тандаңыз жана бүгүнтөн баштап жаңы кесипти өздөштүрүңүз.
              </p>
            </div>
            <Link to="/courses">
              <Button variant="ghost" className="gap-2">
                Бардык курстар <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.slice(0, 3).map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id="advantages" className="py-24 bg-emerald-600 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: "Практика 70%", icon: CheckCircle2 },
              { label: "Тажрыйбалуу менторлор", icon: Users },
              { label: "Сертификат", icon: Award },
              { label: "Стажировка", icon: Rocket },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-4"
              >
                <div className="mx-auto w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="font-bold text-lg">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-gray-900 mb-16 text-center">Окуучулардын пикирлери</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-8 rounded-4xl relative"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                  <div>
                    <div className="font-bold text-gray-900">{t.name}</div>
                    <div className="text-xs text-emerald-600 font-bold uppercase tracking-wider">{t.role}</div>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{t.content}"</p>
                <div className="absolute top-8 right-8 text-emerald-200">
                  <MessageSquare className="w-12 h-12" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section id="contact-preview" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 lg:p-20">
                <h2 className="text-4xl font-black text-gray-900 mb-8">Биз менен байланышыңыз</h2>
                <div className="space-y-6 mb-12">
                  <div className="flex items-center gap-4">
                    <div className="bg-emerald-50 p-3 rounded-xl">
                      <Phone className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Телефон / WhatsApp</div>
                      <div className="text-xl font-bold text-gray-900">+996 702 952 200</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-emerald-50 p-3 rounded-xl">
                      <MessageSquare className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Дарек</div>
                      <div className="text-xl font-bold text-gray-900">Баткен шаары</div>
                    </div>
                  </div>
                </div>
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto">Катталуу формасы</Button>
                </Link>
              </div>
              <div className="h-100 lg:h-auto min-h-100">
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
      </section>
    </div>
  );
}
