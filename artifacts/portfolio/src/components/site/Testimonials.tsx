import { useEffect, useState } from "react";
import { testimonials as staticTestimonials } from "@/data/testimonials";
import { listAdminTestimonials, subscribe } from "@/lib/testimonialStore";

export function Testimonials() {
  const [adminTestimonials, setAdminTestimonials] = useState(() => listAdminTestimonials());

  useEffect(() => subscribe(() => setAdminTestimonials(listAdminTestimonials())), []);

  const testimonials = [...adminTestimonials, ...staticTestimonials];
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="section" aria-labelledby="testimonials-title">
      <div className="shell">
        <h2 id="testimonials-title" className="section-title">
          What learners say
        </h2>
        <ul className="mt-14 grid gap-12 md:grid-cols-2 md:gap-8">
          {testimonials.map((item) => (
            <li key={item.id}>
              <figure>
                <blockquote className="item-title">&ldquo;{item.content}&rdquo;</blockquote>
                <figcaption className="mt-4 text-ink-2">
                  <span className="font-semibold text-ink">{item.name}</span>
                  <br />
                  {[item.role, item.company, item.course].filter(Boolean).join(", ")}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
