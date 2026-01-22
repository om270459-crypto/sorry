import { Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleField from '@/components/ParticleField';
import CustomCursor from '@/components/CustomCursor';
import GlassNavbar from '@/components/GlassNavbar';
import HeroSection from '@/components/HeroSection';
import LoveLetterSection from '@/components/LoveLetterSection';
import CountdownSection from '@/components/CountdownSection';
import FooterSection from '@/components/FooterSection';

// Loading fallback for 3D canvas
function LoadingFallback() {
  return (
    <div className="fixed inset-0 z-0 bg-background">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 rounded-full bg-gradient-passion"
          style={{ filter: 'blur(20px)' }}
        />
      </div>
    </div>
  );
}

const Index = () => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-screen bg-background overflow-x-hidden"
      >
        {/* Custom Cursor */}
        <CustomCursor />

        {/* 3D Particle Background */}
        <Suspense fallback={<LoadingFallback />}>
          <ParticleField />
        </Suspense>

        {/* Glass Navigation */}
        <GlassNavbar />

        {/* Main Content */}
        <main className="relative z-10">
          <HeroSection />
          <LoveLetterSection />
          <CountdownSection />
          <FooterSection />
        </main>

        {/* Ambient Glow Overlays */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Top left glow */}
          <div 
            className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full opacity-30"
            style={{
              background: 'radial-gradient(circle, rgba(193, 1, 87, 0.3) 0%, transparent 60%)',
              filter: 'blur(80px)'
            }}
          />
          {/* Bottom right glow */}
          <div 
            className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(88, 74, 151, 0.4) 0%, transparent 60%)',
              filter: 'blur(80px)'
            }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Index;
