import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer className="relative py-20 overflow-hidden">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(78, 11, 55, 0.3) 100%)'
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Top Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-16"
        />

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Heart Logo */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex mb-8"
          >
            <Heart 
              className="w-16 h-16 text-primary" 
              fill="currentColor"
              style={{ filter: 'drop-shadow(0 0 30px rgba(193, 1, 87, 0.6))' }}
            />
          </motion.div>

          {/* Title */}
          <h3 className="font-display text-3xl md:text-4xl text-white-ice mb-4">
            Made with{' '}
            <span className="text-primary">♥</span>
            {' '}in our Digital Sanctuary
          </h3>

          {/* Subtitle */}
          <p className="font-body text-lg text-white-lavender italic mb-8 max-w-md mx-auto">
            Where love transcends the boundaries of space and time, 
            existing eternally in the realm of hearts connected.
          </p>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <Sparkles className="w-4 h-4 text-secondary" />
            <div className="w-24 h-px bg-gradient-passion" />
            <Heart className="w-4 h-4 text-primary" fill="currentColor" />
            <div className="w-24 h-px bg-gradient-passion" />
            <Sparkles className="w-4 h-4 text-secondary" />
          </div>

          {/* Year */}
          <p className="font-display text-sm tracking-widest text-white-lavender opacity-60">
            sorry for you — Forever & Always
          </p>
        </motion.div>

        {/* Floating Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 12}%`,
              bottom: '20%'
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8
            }}
          >
            <Heart 
              className="text-primary" 
              fill="currentColor"
              style={{ 
                width: 8 + (i % 3) * 4, 
                height: 8 + (i % 3) * 4,
                filter: 'drop-shadow(0 0 8px rgba(193, 1, 87, 0.5))'
              }}
            />
          </motion.div>
        ))}
      </div>
    </footer>
  );
}
