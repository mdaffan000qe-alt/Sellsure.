import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Regular Online Shopper',
    text: 'I used to be scared of ordering from Instagram pages. SellSure changed that completely. Now I always check the Trust Score before placing any order.',
    rating: 5,
    avatar: 'P',
    color: '#2563EB',
  },
  {
    name: 'Arjun Mehta',
    role: 'Founder, Velco Fashion',
    text: 'After getting verified on SellSure, our conversion rate increased by 40%. Customers trust us more when they see the verified badge on our profile.',
    rating: 5,
    avatar: 'A',
    color: '#16A34A',
  },
  {
    name: 'Kavita Reddy',
    role: 'Buyer from Hyderabad',
    text: 'I saved ₹5,000 because SellSure showed a low Trust Score for a seller I was about to buy from. Later found out they were scamming people.',
    rating: 5,
    avatar: 'K',
    color: '#F59E0B',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28 bg-surface-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-warning/5 text-warning text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Loved by Buyers & Sellers
          </h2>
          <p className="mt-4 text-text-secondary max-w-xl mx-auto text-lg">
            See what our community has to say about SellSure.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 border border-border-light hover:shadow-xl hover:-translate-y-1 transition-premium relative"
            >
              <Quote className="w-8 h-8 text-primary/10 absolute top-6 right-6" />
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: testimonial.color }}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-text-primary">{testimonial.name}</p>
                  <p className="text-sm text-text-tertiary">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-0.5 mb-3">
                {[1,2,3,4,5].map(i => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i <= testimonial.rating ? 'fill-warning text-warning' : 'text-border'}`}
                  />
                ))}
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
