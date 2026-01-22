import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
export default function GlassNavbar() {
  // Note: Framer Motion animates `transform`, which would override Tailwind's
  // `-translate-x-1/2`. We keep centering via Motion's `x: "-50%"` instead.
  return <motion.nav initial={{
    y: -100,
    x: "-50%",
    opacity: 0
  }} animate={{
    y: 0,
    x: "-50%",
    opacity: 1
  }} transition={{
    duration: 1,
    ease: [0.22, 1, 0.36, 1],
    delay: 0.5
  }} className="fixed top-6 left-1/2 z-50">
      <div className="glass-card rounded-full px-8 py-4 gap-8 border-none items-center justify-center flex flex-row">
        {/* Logo */}
        <motion.div className="flex items-center gap-2" whileHover={{
        scale: 1.05
      }} transition={{
        type: 'spring',
        stiffness: 400
      }}>
          <motion.div animate={{
          scale: [1, 1.2, 1],
          filter: ['drop-shadow(0 0 10px #c10157)', 'drop-shadow(0 0 20px #c10157)', 'drop-shadow(0 0 10px #c10157)']
        }} transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut'
        }}>
            <Heart className="w-6 h-6 text-primary fill-primary" />
          </motion.div>
          <span className="font-display text-xl tracking-wider text-white-pearl">
            SO SORRY	
          </span>
        </motion.div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {['Sanctuary', 'Love Letter', 'Forever'].map((item, index) => <motion.a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="relative font-display text-sm tracking-widest text-white-lavender hover:text-primary transition-colors" whileHover={{
          y: -2
        }} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.8 + index * 0.1
        }} data-hoverable>
              {item}
              <motion.span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-passion" whileHover={{
            width: '100%'
          }} transition={{
            duration: 0.3
          }} />
            </motion.a>)}
        </div>

        {/* CTA Button */}
        <motion.button className="btn-romantic text-sm px-6 py-2 text-white-snow" whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 1.1
      }} data-hoverable>
          Enter Heart
        </motion.button>
      </div>
    </motion.nav>;
}