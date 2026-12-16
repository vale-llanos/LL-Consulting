import { motion, useReducedMotion } from 'framer-motion';

export interface ShinyTextProps {
  text: string;
  className?: string;
  speed?: number;
  baseColor?: string;
  shineColor?: string;
  spreadDeg?: number;
  disabled?: boolean;
}

export function ShinyText({
  text,
  className = '',
  speed = 3,
  baseColor = '#64CEFB',
  shineColor = '#ffffff',
  spreadDeg = 100,
  disabled = false,
}: ShinyTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const isStatic = disabled || shouldReduceMotion;

  return (
    <motion.span
      className={`inline-block ${className}`}
      style={{
        backgroundImage: `linear-gradient(${spreadDeg}deg, ${baseColor} 0%, ${baseColor} 40%, ${shineColor} 50%, ${baseColor} 60%, ${baseColor} 100%)`,
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }}
      initial={{ backgroundPosition: '150% 50%' }}
      animate={
        isStatic
          ? { backgroundPosition: '50% 50%' }
          : { backgroundPosition: ['150% 50%', '-50% 50%'] }
      }
      transition={
        isStatic
          ? undefined
          : {
              duration: speed,
              ease: 'linear',
              repeat: Infinity,
              repeatType: 'loop',
            }
      }
    >
      {text}
    </motion.span>
  );
}
