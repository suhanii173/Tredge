import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Bot, Target, Star, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/AuthContext';
import EarthCanvas from '../components/earth/EarthCanvas';
import FeaturesSection from '../components/landing/FeaturesSection';
import CTASection from '../components/landing/CTASection';

const testimonials = [
  { name: 'Aria Chen', role: 'Climate Activist', text: 'TREDGE completely changed how I see my daily choices. Down 40% in 3 months!', badge: 'Eco Warrior', stat: '-40%', statLabel: 'Carbon Reduction' },
  { name: 'Marcus Webb', role: 'Software Engineer', text: 'The gamification is insane. My team reduced office emissions by 25% in two weeks.', badge: 'Carbon Ninja', stat: '-25%', statLabel: 'Team Emissions' },
  { name: 'Sofia M.', role: 'Sustainability Researcher', text: 'AI insights that actually match real behavioral science. The future of climate action.', badge: 'Earth Guardian', stat: '92/100', statLabel: 'Eco Score' },
  { name: 'Kai N.', role: 'Student & Eco Influencer', text: 'Seeing my Earth get greener is addictive in the best way. Love this app!', badge: 'Green Starter', stat: '30 Days', statLabel: 'Streak' },
];

export default function Landing() {
  const { currentUser } = useAuth();
  const isLoggedIn = !!currentUser;

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0 hero-gradient pointer-events-none" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              style={{ left: `${5 + (i * 4.5) % 95}%`, top: `${10 + (i * 7.3) % 80}%` }}
              animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
              transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: (i % 5) * 0.4 }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  AI-Powered Sustainability Platform
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] mb-6"
              >
                <span className="text-foreground">TRACK.</span><br />
                <span className="gradient-text">REDUCE.</span><br />
                <span className="text-foreground">SAVE THE</span><br />
                <span className="gradient-text glow-green-text">PLANET.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl"
              >
                TREDGE uses AI to analyze your carbon footprint, generate personalized eco missions, and gamify your journey to net zero.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex flex-wrap gap-3 mb-10"
              >
                {isLoggedIn ? (
                  <Link to="/dashboard">
                    <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold glow-green px-8">
                      <LayoutDashboard className="mr-2 w-5 h-5" /> Go to Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Link to="/register">
                    <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold glow-green px-8">
                      Start Tracking <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                )}
                <Link to="/calculator">
                  <Button size="lg" variant="outline" className="border-white/10 hover:border-primary/30 hover:bg-primary/5 px-8">
                    <Zap className="mr-2 w-4 h-4 text-primary" /> Calculate Footprint
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/ai-chat">
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-blue-400" />
                    </div>
                    Talk to AI
                  </button>
                </Link>
                <Link to="/missions">
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                      <Target className="w-4 h-4 text-purple-400" />
                    </div>
                    Eco Missions
                  </button>
                </Link>
              </motion.div>
            </div>

            {/* Right - 3D Earth */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="hidden lg:flex items-center justify-center"
            >
              <div className="relative w-full h-[500px]">
                <div className="absolute w-80 h-80 rounded-full bg-primary/5 blur-3xl animate-pulse pointer-events-none" />
                <EarthCanvas height={500} ecoScore={50} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <FeaturesSection />

      {/* Testimonials */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="font-display text-4xl font-black mb-4">
              <span className="text-foreground">Loved by</span>{' '}
              <span className="gradient-text">Eco Warriors</span>
            </h2>
            <p className="text-muted-foreground text-lg">Join thousands making a real difference for our planet.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl border border-white/6 p-6 flex flex-col card-hover"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4 italic">"{t.text}"</p>
                <div className="mb-4">
                  <div className="text-2xl font-display font-bold gradient-text">{t.stat}</div>
                  <div className="text-xs text-muted-foreground">{t.statLabel}</div>
                </div>
                <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-blue-500/20 border border-primary/30 flex items-center justify-center font-bold text-primary text-sm">
                    {t.name[0]}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary whitespace-nowrap">{t.badge}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </div>
  );
}