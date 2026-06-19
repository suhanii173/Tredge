import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Globe, TrendingDown, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { base44 } from '@/api/base44Client';
import EarthCanvas from '../components/earth/EarthCanvas';

export default function EarthView() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!currentUser) return;
    base44.entities.UserProfile.filter({ user_id: currentUser.id }, '-created_date', 1)
      .then(p => setProfile(p[0] || null));
  }, [currentUser]);

  const ecoScore = profile?.eco_score || 50;

  const getScoreLabel = (score) => {
    if (score >= 80) return { label: 'Thriving', color: 'text-green-400' };
    if (score >= 60) return { label: 'Recovering', color: 'text-yellow-400' };
    if (score >= 40) return { label: 'Stressed', color: 'text-orange-400' };
    return { label: 'Critical', color: 'text-red-400' };
  };

  const status = getScoreLabel(ecoScore);

  return (
    <div className="min-h-screen pt-16 pb-12 px-4 flex flex-col items-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-8">
        <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <h1 className="font-display text-4xl font-black mb-2">
          <span className="gradient-text">Your Earth</span>
        </h1>
        <p className="text-muted-foreground">Drag to rotate. Watch your planet heal as your eco score improves.</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
        className="relative w-full max-w-xl">
        <div className="absolute inset-0 rounded-full bg-primary/5 blur-3xl animate-pulse pointer-events-none" />
        <EarthCanvas height={500} ecoScore={ecoScore} />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="grid grid-cols-3 gap-4 w-full max-w-xl mt-8">
        {[
          { label: 'Eco Score', value: `${ecoScore}/100`, icon: Globe, color: 'text-primary' },
          { label: 'Status', value: status.label, icon: Leaf, color: status.color },
          { label: 'CO₂ Saved', value: `${(profile?.total_co2_saved || 0).toFixed(0)}kg`, icon: TrendingDown, color: 'text-blue-400' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="glass-card rounded-xl border border-white/6 p-4 text-center">
              <Icon className={`w-5 h-5 ${stat.color} mx-auto mb-2`} />
              <div className={`text-lg font-display font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          );
        })}
      </motion.div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        className="text-center text-sm text-muted-foreground mt-6 max-w-md">
        Your Earth's appearance changes as your eco score improves. Complete missions and log your footprint to see it bloom. 🌱
      </motion.p>
    </div>
  );
}