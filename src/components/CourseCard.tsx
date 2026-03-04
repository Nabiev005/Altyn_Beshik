import { Link } from "react-router-dom";
import { Clock, Tag, ArrowRight } from "lucide-react";
import { Course } from "../types";
import { motion } from "motion/react";

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-emerald-100 transition-all duration-500"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-emerald-600">
          {course.duration}
        </div>
      </div>
      <div className="p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
          {course.description}
        </p>
        <div className="flex items-center justify-between pt-6 border-t border-gray-50">
          <div className="flex items-center gap-2 text-emerald-600 font-bold">
            <Tag className="w-4 h-4" />
            <span>{course.price}</span>
          </div>
          <Link
            to={`/courses#${course.id}`}
            className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-emerald-600 transition-colors"
          >
            Кененирээк
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
