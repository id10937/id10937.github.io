import { motion } from 'framer-motion';

interface OrbProps {
  className?: string;
  delay?: number;
  duration?: number;
  size?: string;
}

function Orb({ className, delay = 0, duration = 6, size = 'w-72 h-72' }: OrbProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: [0.3, 0.6, 0.3],
        scale: [1, 1.1, 1],
        y: [0, -20, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`absolute rounded-full blur-3xl ${size} ${className}`}
    />
  );
}

export function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main blue orb */}
      <Orb 
        className="top-10 left-10 bg-primary/30" 
        delay={0}
        duration={8}
      />
      
      {/* Cyan accent orb */}
      <Orb 
        className="bottom-20 right-10 bg-electric/20" 
        delay={2}
        duration={10}
        size="w-96 h-96"
      />
      
      {/* Small accent orb */}
      <Orb 
        className="top-1/2 right-1/4 bg-accent/20" 
        delay={4}
        duration={7}
        size="w-48 h-48"
      />
      
      {/* Subtle accent orb */}
      <Orb 
        className="bottom-1/3 left-1/4 bg-primary/10" 
        delay={3}
        duration={9}
        size="w-64 h-64"
      />
    </div>
  );
}

export function GridOverlay() {
  return (
    <div className="absolute inset-0 cyber-grid opacity-50 pointer-events-none" />
  );
}

export function ScanLine() {
  return (
    <motion.div
      initial={{ y: '-100%' }}
      animate={{ y: '100vh' }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent pointer-events-none"
    />
  );
}
