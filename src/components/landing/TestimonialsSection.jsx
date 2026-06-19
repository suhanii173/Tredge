import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import GlowCard from '../ui/GlowCard';

const testimonials = [
  {
    name: 'Aria Chen',
    role: 'Climate Activist',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face',
    text: 'TREDGE completely changed how I see my daily choices. The AI coach gave me a roadmap I actually stick to. Down 40% in 3 months!',
    badge: 'Eco Warrior',
    score: 89,
  },
  {
    name: 'Marcus Webb',
    role: 'Software Engineer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
    text: 'The gamification is insane. I got my whole team competing on the leaderboard. We reduced office emissions by 25% in two weeks.',
    badge: 'Carbon Ninja',
    score: 76,
  },
  {
    name: 'Sofia Martinez',
    role: 'Sustainability Researcher',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face',
    text: 'The analytics are genuinely impressive. AI-generated insights that actually match real behavioral science. This is the future.',
    badge: 'Earth Guardian',
    score: 94,
  },
  {
    name: 'Kai Nakamura',
    role: 'Student & Eco Influencer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face',
    text: 'The 3D Earth visualization motivated me more than any infographic. Seeing my Earth get greener is addictive in the best way.',
    badge: 'Green Starter',
    score: 65,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl font-black mb-4">
            <span className="text-foreground">Real People,</span>{' '}
            <span className="gradient-text">Real Impact</span>
          </h2>
          <p className="text-muted-foreground text-lg">Join 2.1M+ eco warriors already changing the world.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlowCard className="p-5 h-full flex flex-col">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover border border-white/10" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium whitespace-nowrap">
                    {t.badge}
                  </span>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}