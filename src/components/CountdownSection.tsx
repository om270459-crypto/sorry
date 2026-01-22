import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Heart, Clock, Infinity as InfinityIcon } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function useCountdown(targetDate: Date): TimeLeft {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Calculate time elapsed since target date (counting UP)
      const difference = new Date().getTime() - targetDate.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

function CountdownUnit({
  value,
  label,
  index,
}: {
  value: number;
  label: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.8, type: "spring" }}
      viewport={{ once: true }}
      className="glass-card rounded-2xl p-6 md:p-8 text-center relative overflow-hidden group"
      whileHover={{ scale: 1.05, y: -5 }}
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-passion opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

      {/* Number */}
      <motion.div
        key={value}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="font-display text-5xl md:text-7xl text-white-ice mb-2"
        style={{
          textShadow:
            "0 0 30px rgba(193, 1, 87, 0.5), 0 0 60px rgba(193, 1, 87, 0.3)",
        }}
      >
        {String(value).padStart(2, "0")}
      </motion.div>

      {/* Label */}
      <span className="font-display text-sm tracking-widest text-white-lavender uppercase">
        {label}
      </span>

      {/* Shimmer */}
      <div className="absolute inset-0 animate-shimmer pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}

// Define outside to prevent recreation on every render
const START_DATE = new Date("2010-08-02T00:00:00");

export default function CountdownSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  // Start date: 2010/08/02
  /* Use START_DATE constant */
  const timeLeft = useCountdown(START_DATE);

  const timeUnits = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <section
      ref={ref}
      id="forever"
      className="sanctuary-section min-h-screen py-32 relative"
    >
      {/* Background Effects */}
      <motion.div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(193, 1, 87, 0.2) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.div
        style={{ scale, opacity }}
        className="container mx-auto px-4 relative z-10"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <Clock className="w-6 h-6 text-secondary" />
            <span className="font-display text-sm tracking-[0.3em] text-white-lavender uppercase">
              Counting Every Moment
            </span>
            <InfinityIcon className="w-6 h-6 text-secondary" />
          </motion.div>

          <h2 className="font-display text-5xl md:text-7xl text-white-ice mb-4">
            Until{" "}
            <span className="text-glow-magenta bg-clip-text text-transparent bg-gradient-passion">
              Forever
            </span>
          </h2>
          <p className="font-body text-xl text-white-lavender italic">
            Time You Are Alive
          </p>
        </motion.div>

        {/* Countdown Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto mb-16">
          {timeUnits.map((unit, index) => (
            <CountdownUnit key={unit.label} {...unit} index={index} />
          ))}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-4 glass-card rounded-full px-8 py-4">
            <Heart
              className="w-6 h-6 text-primary animate-heart-beat"
              fill="currentColor"
            />
            <span className="font-display text-lg text-white-pearl">
              Hope Being Together For The Rest of Our Life
            </span>
            <Heart
              className="w-6 h-6 text-primary animate-heart-beat"
              fill="currentColor"
            />
          </div>
        </motion.div>

        {/* Decorative Hearts */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className="absolute pointer-events-none"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30 - i * 5, 0],
              rotate: [0, 10, -10, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            <Heart
              className="text-primary"
              fill="currentColor"
              size={16 + i * 4}
              style={{
                filter: "drop-shadow(0 0 10px rgba(193, 1, 87, 0.5))",
              }}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
