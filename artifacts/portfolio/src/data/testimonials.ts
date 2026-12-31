export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  course: string;
}

// Only real, permitted quotes belong here. The section stays hidden while this
// list and the admin-managed list are both empty.
export const testimonials: Testimonial[] = [];
