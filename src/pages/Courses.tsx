import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, Clock, Tag, ArrowRight, User } from "lucide-react";
import { COURSES } from "../constants";
import Button from "../components/Button";

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = React.useState(COURSES[0].id);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>, courseTitle: string) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");

    const text = `Саламатсызбы! Менин атым ${name}. Телефонум: ${phone}. Катталууну каалаган курсум: ${courseTitle}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/996702952200?text=${encodedText}`, "_blank");
  };

  return (
    <div id="courses-page" className="pt-32 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="courses-header" className="text-center mb-20">
          <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight">Биздин курстар</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Заманбап IT кесиптерин нөлдөн баштап өздөштүрүңүз. Биздин программалар актуалдуу технологияларга негизделген.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-4 space-y-4">
            {COURSES.map((course) => (
              <button
                key={course.id}
                onClick={() => setSelectedCourse(course.id)}
                className={`w-full text-left p-6 rounded-3xl transition-all duration-300 border-2 ${
                  selectedCourse === course.id
                    ? "bg-white border-emerald-600 shadow-xl shadow-emerald-100"
                    : "bg-white/50 border-transparent hover:bg-white hover:border-gray-200"
                }`}
              >
                <div className="font-bold text-lg text-gray-900 mb-1">{course.title}</div>
                <div className="text-sm text-gray-500">{course.duration}</div>
              </button>
            ))}
          </div>

          {/* Course Details Content */}
          <div className="lg:col-span-8">
            {COURSES.filter((c) => c.id === selectedCourse).map((course) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-[3rem] p-12 shadow-xl border border-gray-100"
              >
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black text-gray-900">{course.title}</h2>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm font-bold">
                        <Tag className="w-4 h-4" />
                        <span>{course.price}</span>
                      </div>
                    </div>
                  </div>
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full md:w-48 h-32 object-cover rounded-2xl shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      Окуу программасы
                    </h3>
                    <ul className="space-y-4">
                      {course.fullProgram.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <User className="w-6 h-6 text-emerald-600" />
                      Кимдерге ылайыктуу?
                    </h3>
                    <p className="text-gray-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-gray-100">
                      {course.targetAudience}
                    </p>
                  </div>
                </div>

                <div className="pt-12 border-t border-gray-100">
                  <h3 className="text-2xl font-black text-gray-900 mb-8">Катталуу</h3>
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => handleSubmit(e, course.title)}>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Аты-жөнүңүз</label>
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="Мисалы: Азамат Ибраимов"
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
                    <div className="md:col-span-2">
                      <Button type="submit" size="lg" className="w-full">Азыр катталуу</Button>
                    </div>
                  </form>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
