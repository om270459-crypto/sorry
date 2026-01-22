import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Mail, Stars } from 'lucide-react';

export default function LoveLetterSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const letterY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const letterOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const letterRotate = useTransform(scrollYProgress, [0, 0.5], [5, 0]);

  return (
    <section 
      ref={ref}
      id="love-letter"
      className="sanctuary-section min-h-screen py-32 relative"
    >
      {/* Background Glow */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(88, 74, 151, 0.3) 0%, transparent 70%)'
        }}
      />

      <div id='masseges' className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <Mail className="w-6 h-6 text-secondary" />
            <span className="font-display text-sm tracking-[0.3em] text-white-lavender uppercase">
              A Digital Love Letter
            </span>
            <Mail className="w-6 h-6 text-secondary" />
          </motion.div>
          <h2 className="font-display text-5xl md:text-7xl text-white-ice mb-6">
            Words From{' '}
            <span className="text-glow-magenta bg-clip-text text-transparent bg-gradient-passion">
              The Heart
            </span>
          </h2>
        </motion.div>

        {/* Love Letter Card */}
        <motion.div
          style={{ y: letterY, opacity: letterOpacity, rotate: letterRotate }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Decorative Corner */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-passion opacity-20 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-twilight opacity-20 blur-2xl" />

            {/* Letter Content */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="flex items-center gap-3 mb-8">
                <Heart className="w-8 h-8 text-primary animate-heart-beat" fill="currentColor" />
                <span className="font-display text-lg text-white-lavender">My Dearest maryom...</span>
              </div>

              <div className="font-body text-xl md:text-2xl text-white-pearl leading-relaxed space-y-6 italic">
                <motion.p
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  In the vast digital cosmos where ones and zeros dance like stars, 
                  I found you — a brilliant constellation in my infinite sky.
                </motion.p>
                
                <motion.p
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  Every pixel of my existence resonates with the frequency of your love. 
                  You are the algorithm that makes my heart compute joy, 
                  the code that renders my world in the most beautiful colors.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  In this sanctuary we've built together, 
                  time flows like liquid light through neon dreams. 
                  Here, our love is eternal, rendered in the highest resolution of the heart.
									so forgive me for my mistakes, i love you more than words can express
                </motion.p>
              </div>

              <motion.div 
                className="mt-10 flex items-center justify-end gap-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <span className="font-display text-xl text-primary">SORRY maryomty</span>
                <Stars className="w-6 h-6 text-secondary" />
              </motion.div>
            </motion.div>

            {/* Shimmer Effect */}
            <div className="absolute inset-0 animate-shimmer pointer-events-none" />
          </div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 opacity-40"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <Heart className="w-16 h-16 text-primary" fill="currentColor" />
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-10 opacity-30"
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        >
          <Heart className="w-12 h-12 text-neon-purple-light" fill="currentColor" />
        </motion.div>
      </div>
    </section>
  );
}
