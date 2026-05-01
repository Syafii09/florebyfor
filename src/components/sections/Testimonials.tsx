import { getTestimonials } from "@/lib/supabase-data";
import { testimonials as staticTestimonials } from "@/data/testimonials";
import TestimonialsClient from "./TestimonialsClient";

export const revalidate = 60;

export default async function Testimonials() {
  const testimonials = await getTestimonials();
  const display = testimonials.length > 0 ? testimonials : staticTestimonials;
  return <TestimonialsClient testimonials={display} />;
}