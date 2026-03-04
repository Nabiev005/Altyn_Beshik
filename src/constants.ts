import { Course, Testimonial } from "./types";

export const COURSES: Course[] = [
  {
    id: "frontend",
    title: "Frontend (React)",
    description: "Заманбап веб-сайттарды жана интерфейстерди түзүүнү үйрөнүңүз.",
    duration: "6 ай",
    price: "7000 сом/ай",
    fullProgram: [
      "HTML5 & CSS3 негиздери",
      "JavaScript (ES6+) тереңдетилген",
      "React.js жана State Management",
      "Tailwind CSS жана заманбап дизайн",
      "Git & GitHub менен иштөө",
      "Дипломдук долбоор"
    ],
    targetAudience: "Нөлдөн баштап веб-иштеп чыгуучу болгусу келгендерге.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "backend",
    title: "Backend (Node.js)",
    description: "Сервердик бөлүктү, маалымат базаларын жана API түзүүнү үйрөнүңүз.",
    duration: "6 ай",
    price: "7000 сом/ай",
    fullProgram: [
      "Node.js жана Express.js негиздери",
      "Маалымат базалары (PostgreSQL, MongoDB)",
      "REST API жана GraphQL",
      "Авторизация жана Коопсуздук",
      "Docker жана Деплоймент",
      "Дипломдук долбоор"
    ],
    targetAudience: "Логикалык ой жүгүртүүсү күчтүү жана сервердик технологияларга кызыккандарга.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "python",
    title: "Python (Django)",
    description: "Эң популярдуу тилдердин биринде программалоону жана веб-тиркемелерди түзүүнү үйрөнүңүз.",
    duration: "6 ай",
    price: "7000 сом/ай",
    fullProgram: [
      "Python негиздери",
      "Django Framework",
      "Django REST Framework",
      "Маалымат базалары менен иштөө",
      "Автоматташтыруу жана Скрипттер",
      "Дипломдук долбоор"
    ],
    targetAudience: "Программалоону оңой баштап, универсалдуу адис болгусу келгендерге.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "design",
    title: "Графикалык дизайн",
    description: "Визуалдык коммуникация, бренддинг жана заманбап дизайн куралдарын үйрөнүңүз.",
    duration: "4 ай",
    price: "6000 сом/ай",
    fullProgram: [
      "Adobe Photoshop негиздери",
      "Adobe Illustrator (Вектордук графика)",
      "Figma (UI/UX дизайн)",
      "Типографика жана Түстөр теориясы",
      "Портфолио түзүү",
      "Дипломдук долбоор"
    ],
    targetAudience: "Чыгармачыл инсандарга жана визуалдык искусствого кызыккандарга.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "kids",
    title: "Балдар үчүн IT",
    description: "8-14 жаштагы балдар үчүн программалоонун негиздери жана логикалык оюндар.",
    duration: "3 ай",
    price: "4000 сом/ай",
    fullProgram: [
      "Scratch (Блоктук программалоо)",
      "Roblox Studio негиздери",
      "Компьютердик сабаттуулук",
      "Логикалык тапшырмалар",
      "Кичи долбоорлорду түзүү"
    ],
    targetAudience: "Технологияларга кызыккан мектеп окуучуларына.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Азамат Ибраимов",
    role: "Frontend Developer",
    content: "Алтын Бешик мага IT дүйнөсүнө эшик ачты. Менторлордун колдоосу жана практикалык сабактар абдан жардам берди.",
    avatar: "https://i.pravatar.cc/150?u=azamat"
  },
  {
    id: "2",
    name: "Айпери Кадырова",
    role: "Graphic Designer",
    content: "Дизайн курсунан кийин өзүмдүн биринчи заказдарымды ала баштадым. Окутуу сапаты жогору!",
    avatar: "https://i.pravatar.cc/150?u=aiperi"
  },
  {
    id: "3",
    name: "Бакыт Токтогулов",
    role: "Backend Student",
    content: "Баткенде ушундай деңгээлдеги академия ачылганына абдан кубанычтамын. Сабактар кызыктуу өтөт.",
    avatar: "https://i.pravatar.cc/150?u=bakyt"
  }
];
