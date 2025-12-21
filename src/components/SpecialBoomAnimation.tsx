import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SpecialBoomAnimationProps {
  isVisible: boolean;
  onComplete: () => void;
}

const SpecialBoomAnimation: React.FC<SpecialBoomAnimationProps> = ({
  isVisible,
  onComplete,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  // Play only the segment between 4s and 9s
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let stopAudio = () => {};

    if (isVisible) {
      audio.volume = 1.0; // Set to maximum volume (100%)
      audio.currentTime = 4;
      audio.play().catch(error => {
        console.log('Audio play failed:', error);
      });
      stopAudio = () => {
        audio.pause();
        audio.currentTime = 4;
      };
      const handleTimeUpdate = () => {
        if (audio.currentTime >= 9) {
          audio.pause();
          audio.currentTime = 4;
        }
      };
      audio.addEventListener('timeupdate', handleTimeUpdate);
      return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        stopAudio();
      };
    } else {
      stopAudio();
    }
  }, [isVisible]);

  // Generate random particles for explosion effect
  const explosionParticles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 0.8,
    size: Math.random() * 20 + 15,
  }));

  // Generate firework particles
  const fireworkParticles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 1.2 + 0.3,
    size: Math.random() * 25 + 20,
    color: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#ff4757', '#2ed573'][Math.floor(Math.random() * 8)],
  }));

  // Generate large explosion rings
  const explosionRings = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 1.5,
    size: Math.random() * 300 + 200,
  }));

  // Generate laser beams
  const laserBeams = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    startX: Math.random() * 100,
    startY: Math.random() * 100,
    endX: Math.random() * 100,
    endY: Math.random() * 100,
    delay: Math.random() * 2,
    color: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'][Math.floor(Math.random() * 6)],
    width: Math.random() * 4 + 2,
  }));

  // Generate fire explosion particles
  const fireParticles = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 1.5 + 0.5,
    size: Math.random() * 30 + 20,
    color: ['#ff4500', '#ff6347', '#ff8c00', '#ffa500', '#ff7f50', '#ff4500'][Math.floor(Math.random() * 6)],
  }));

  // Generate flame effects
  const flameEffects = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 1 + 0.3,
    size: Math.random() * 150 + 100,
  }));

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onComplete}
        >
          {/* Hidden Audio Element */}
          <audio
            ref={audioRef}
            preload="auto"
            style={{ display: 'none' }}
          >
            <source src="/boom-sound.mp3" type="audio/mpeg" />
            <source src="/boom-sound.ogg" type="audio/ogg" />
            <source src="/boom-sound.wav" type="audio/wav" />
            Your browser does not support the audio element.
          </audio>

          {/* Laser Beams */}
          {laserBeams.map((laser) => {
            const angle = Math.atan2(laser.endY - laser.startY, laser.endX - laser.startX) * 180 / Math.PI;
            const distance = Math.sqrt(Math.pow(laser.endX - laser.startX, 2) + Math.pow(laser.endY - laser.startY, 2));
            
            return (
              <motion.div
                key={`laser-${laser.id}`}
                className="absolute origin-left"
                style={{
                  left: `${laser.startX}%`,
                  top: `${laser.startY}%`,
                  width: `${distance}vw`,
                  height: `${laser.width}px`,
                  backgroundColor: laser.color,
                  boxShadow: `0 0 ${laser.width * 3}px ${laser.width}px ${laser.color}`,
                  transform: `rotate(${angle}deg)`,
                  transformOrigin: '0 50%',
                }}
                initial={{ 
                  scaleX: 0, 
                  opacity: 0
                }}
                animate={{ 
                  scaleX: [0, 1, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{ 
                  duration: 1.5,
                  delay: laser.delay,
                  ease: "easeInOut",
                  repeat: 2,
                  repeatDelay: 0.5
                }}
              />
            );
          })}

          {/* Large Explosion Rings */}
          {explosionRings.map((ring) => (
            <motion.div
              key={`ring-${ring.id}`}
              className="absolute border-4 border-yellow-400 rounded-full"
              style={{
                left: `${ring.x}%`,
                top: `${ring.y}%`,
                width: `${ring.size}px`,
                height: `${ring.size}px`,
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ 
                scale: 0, 
                opacity: 0,
                borderWidth: '4px'
              }}
              animate={{ 
                scale: [0, 1.5, 0],
                opacity: [0, 0.8, 0],
                borderWidth: ['4px', '8px', '2px']
              }}
              transition={{ 
                duration: 3,
                delay: ring.delay,
                ease: "easeOut"
              }}
            />
          ))}

          {/* Explosion Particles Background */}
          {explosionParticles.map((particle) => (
            <motion.div
              key={`explosion-${particle.id}`}
              className="absolute bg-yellow-400 rounded-full"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                boxShadow: `0 0 ${particle.size}px ${particle.size/2}px rgba(255, 193, 7, 0.6)`,
              }}
              initial={{ 
                scale: 0, 
                opacity: 0,
                x: 0,
                y: 0
              }}
              animate={{ 
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
                x: [0, (Math.random() - 0.5) * 400],
                y: [0, (Math.random() - 0.5) * 400]
              }}
              transition={{ 
                duration: 2.5,
                delay: particle.delay,
                ease: "easeOut"
              }}
            />
          ))}

          {/* Firework Particles */}
          {fireworkParticles.map((particle) => (
            <motion.div
              key={`firework-${particle.id}`}
              className="absolute rounded-full"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                boxShadow: `0 0 ${particle.size * 3}px ${particle.size}px ${particle.color}`,
              }}
              initial={{ 
                scale: 0, 
                opacity: 0,
                x: 0,
                y: 0
              }}
              animate={{ 
                scale: [0, 2, 0],
                opacity: [0, 1, 0],
                x: [0, (Math.random() - 0.5) * 300],
                y: [0, (Math.random() - 0.5) * 300]
              }}
              transition={{ 
                duration: 3,
                delay: particle.delay,
                ease: "easeOut"
              }}
            />
          ))}

          {/* Fire Explosion Particles */}
          {fireParticles.map((particle) => (
            <motion.div
              key={`fire-${particle.id}`}
              className="absolute rounded-full"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.size}px ${particle.color}`,
              }}
              initial={{ 
                scale: 0, 
                opacity: 0,
                x: 0,
                y: 0
              }}
              animate={{ 
                scale: [0, 1.8, 0],
                opacity: [0, 1, 0],
                x: [0, (Math.random() - 0.5) * 350],
                y: [0, (Math.random() - 0.5) * 350]
              }}
              transition={{ 
                duration: 2.8,
                delay: particle.delay,
                ease: "easeOut"
              }}
            />
          ))}

          {/* Flame Effects */}
          {flameEffects.map((flame) => (
            <motion.div
              key={`flame-${flame.id}`}
              className="absolute"
              style={{
                left: `${flame.x}%`,
                top: `${flame.y}%`,
                width: `${flame.size}px`,
                height: `${flame.size}px`,
                background: `radial-gradient(circle, #ff4500 0%, #ff6347 30%, #ff8c00 60%, transparent 100%)`,
                borderRadius: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ 
                scale: 0, 
                opacity: 0
              }}
              animate={{ 
                scale: [0, 1.2, 0],
                opacity: [0, 0.9, 0]
              }}
              transition={{ 
                duration: 3,
                delay: flame.delay,
                ease: "easeOut"
              }}
            />
          ))}

          {/* Special Boom Content - No Card Background */}
          <motion.div
            className="relative text-center z-10"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ 
              scale: [0, 1.2, 1, 1.1, 1],
              rotate: [-180, 0, 10, -10, 0]
            }}
            transition={{ 
              duration: 1.5,
              ease: "easeOut"
            }}
            onAnimationComplete={() => {
              setTimeout(onComplete, 3000);
            }}
          >
            {/* WebP Image - Large and Prominent */}
            <motion.img
              src="/special-boom.webp"
              alt="Special Boom"
              className="w-96 h-96 object-contain rounded-2xl shadow-2xl mb-6"
              initial={{ opacity: 0, scale: 0.1 }}
              animate={{ 
                opacity: [0, 1, 1, 1, 1, 1, 1, 1],
                scale: [0.1, 1.2, 0.4, 1.3, 0.4, 1.4, 0.4, 1]
              }}
              transition={{ 
                duration: 3.5,
                ease: [0.25, 0.46, 0.45, 0.94],
                times: [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 1]
              }}
            />

            {/* Text Animation - Below Image */}
            <motion.h1
              className="text-6xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              SPECIAL BOOM!
            </motion.h1>

            <motion.div
              className="text-3xl font-semibold text-white/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <div className="flex items-center justify-center space-x-2">
                <span>💣</span>
                <span>BOOM!</span>
                <span>💥</span>
              </div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              className="text-2xl text-white/80 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
            >
              Maximum rating achieved! 🎉
            </motion.p>
          </motion.div>

          {/* Click to dismiss hint */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 text-sm z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.5 }}
          >
            Click anywhere to dismiss
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SpecialBoomAnimation; 