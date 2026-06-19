import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Leaf, Crown, TrendingUp } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';

export default function Leaderboard() {
  const { currentUser } = useAuth();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.User.list('-xp', 50).then(p => {
      setProfiles(p);
    }).finally(() => setLoading(false));
  }, []);

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-4">
            <Trophy className="w-7 h-7 text-amber-400" />
          </div>
          <h1 className="font-display text-4xl font-black mb-3">
            <span className="gradient-text">Leaderboard</span>
          </h1>
          <p className="text-muted-foreground">Top eco warriors making a difference</p>
        </motion.div>

        {/* Top 3 */}
        {profiles.length >= 3 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="flex items-end justify-center gap-4 mb-8">
            {[profiles[1], profiles[0], profiles[2]].map((p, i) => {
              const rank = i === 1 ? 1 : i === 0 ? 2 : 3;
              const heights = ['h-28', 'h-36', 'h-24'];
              return (
                <div key={p?.id || i} className="flex flex-col items-center gap-2">
                  <div className="text-2xl">{medals[rank - 1]}</div>
                  <div className="w-14 h-14 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center font-bold text-primary text-lg">
                    {p?.username?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div className="text-xs font-semibold truncate max-w-20 text-center">{p?.full_name?.split(' ')[0] || 'Eco Hero'}</div>
                  <div className={`w-20 ${heights[i]} rounded-t-lg border border-white/10 flex items-center justify-center ${rank === 1 ? 'bg-amber-400/10 border-amber-400/20' : 'bg-white/3'}`}>
                    <div className="text-center">
                      <div className="text-sm font-bold text-foreground">{(p?.xp || 0).toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">XP</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {/* Full list */}
        <div className="space-y-2">
          {loading ? (
            [...Array(8)].map((_, i) => <div key={i} className="h-16 glass-card rounded-xl border border-white/6 animate-pulse" />)
          ) : profiles.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Trophy className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No rankings yet. Be the first!</p>
            </div>
          ) : (
            profiles.map((profile, i) => {
              const isMe = profile.id === currentUser?.id;
              return (
                <motion.div key={profile.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  className={`glass-card rounded-xl border p-4 flex items-center gap-4 ${isMe ? 'border-primary/30 bg-primary/5' : 'border-white/6'}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm ${
                    i < 3 ? 'bg-amber-400/10 border border-amber-400/20 text-amber-400' : 'bg-muted/30 text-muted-foreground'
                  }`}>
                    {i < 3 ? medals[i] : `#${i + 1}`}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center font-bold text-primary">
                    {profile.full_name?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{profile.full_name || 'Eco Warrior'}{isMe && <span className="ml-2 text-xs text-primary">(You)</span>}</div>
                    <div className="text-xs text-muted-foreground">Level {profile.level || 1} • {profile.streak_days || 0} day streak</div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="text-right hidden sm:block">
                      <div className="text-xs text-muted-foreground">Eco Score</div>
                      <div className="font-bold text-primary">{profile.eco_score || 50}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">XP</div>
                      <div className="font-bold text-yellow-400">{(profile.xp || 0).toLocaleString()}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}