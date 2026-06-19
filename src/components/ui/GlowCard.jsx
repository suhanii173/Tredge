import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function GlowCard({ children, className, glowColor = 'green', hover = true, onClick }) {
  const glowMap = {
    green: 'hover:shadow-[0_0_30px_hsl(152_100%_50%/0.15)] hover:border-primary/30',
    blue: 'hover:shadow-[0_0_30px_hsl(217_91%_60%/0.15)] hover:border-secondary/30',
    purple: 'hover:shadow-[0_0_30px_hsl(270_80%_65%/0.15)] hover:border-purple-500/30',
    gold: 'hover:shadow-[0_0_30px_hsl(43_96%_56%/0.15)] hover:border-yellow-500/30',
  };

  return (
    <motion.div
      whileHover={hover ? { y: -3 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={cn(
        'glass-card rounded-xl border border-white/6 transition-all duration-300',
        hover && glowMap[glowColor],
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </motion.div>
  );
}