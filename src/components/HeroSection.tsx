import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const textVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 1 + i * 0.2,
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <section 
      ref={ref}
      id="sanctuary"
      className="sanctuary-section min-h-[120vh] relative overflow-hidden"
    >
      {/* Background Gradient Orbs */}
      <motion.div
        className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full animate-pulse-glow"
        style={{ 
          background: 'radial-gradient(circle, rgba(193, 1, 87, 0.3) 0%, transparent 60%)',
          filter: 'blur(60px)'
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full animate-pulse-glow"
        style={{ 
          background: 'radial-gradient(circle, rgba(88, 74, 151, 0.4) 0%, transparent 60%)',
          filter: 'blur(60px)'
        }}
        animate={{
          x: [0, -40, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{ 
          background: 'radial-gradient(circle, rgba(139, 213, 196, 0.2) 0%, transparent 60%)',
          filter: 'blur(80px)'
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Hero Content */}
      <motion.div 
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center"
        style={{ y, opacity, scale }}
      >
        {/* Floating Hearts */}
        <motion.div
          className="absolute top-1/4 left-1/4"
          animate={{ y: [0, -30, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Heart className="w-12 h-12 text-primary opacity-40" fill="currentColor" />
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-1/4"
          animate={{ y: [0, 20, 0], rotate: [0, -15, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <Heart className="w-8 h-8 text-neon-purple-light opacity-50" fill="currentColor" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 left-1/3"
          animate={{ y: [0, -25, 0], rotate: [0, 20, -20, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <Heart className="w-10 h-10 text-secondary opacity-30" fill="currentColor" />
        </motion.div>

        {/* Pre-title */}
        <motion.div
          custom={0}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3 mb-6"
        >
          <Sparkles className="w-5 h-5 text-secondary" />
          <span className="font-display text-sm tracking-[0.3em] text-white-lavender uppercase">
							A Digital Sanctuary of Love For My Best <span className="text-primary" style={{fontSize: '32px', fontWeight: 'bolder' }}>Maryom</span>
						</span>
          <Sparkles className="w-5 h-5 text-secondary" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          custom={1}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="font-display text-6xl md:text-8xl lg:text-9xl tracking-tight mb-8"
        >
          <span className="block text-white-ice">I 'M</span>
          <span className="block text-glow-magenta bg-clip-text text-transparent bg-gradient-passion">
            SO SORRY
          </span>
          <span className="block text-white-pearl">For You</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="font-body text-xl md:text-2xl text-white-lavender max-w-2xl leading-relaxed mb-12 italic"
        >
          In the neon glow of a thousand digital dreams, 
          <br />our hearts find their eternal sanctuary,
					so forgive me for my mistakes
        </motion.p>

        {/* CTA Button */}
        <motion.button
          custom={3}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="btn-romantic text-white-snow group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          data-hoverable
        >
					<a href="#masseges">
          <span className="relative z-10 flex items-center gap-3">
            <Heart className="w-5 h-5 animate-heart-beat" fill="currentColor" />
            Forgive Me
            <Heart className="w-5 h-5 animate-heart-beat" fill="currentColor" />
          </span>
					</a>
        </motion.button>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-display text-xs tracking-widest text-white-lavender opacity-60">
              Scroll to explore
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
