export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  fullProgram: string[];
  targetAudience: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
