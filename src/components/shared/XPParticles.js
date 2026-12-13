import React, { useEffect, useState, useCallback } from 'react';
import './XPParticles.css';

const XPParticles = () => {
  const [particles, setParticles] = useState([]);

  const spawnParticle = useCallback((x, y, amount, type = 'xp') => {
    const id = Date.now() + Math.random();
    const newParticle = {
      id,
      x,
      y,
      amount,
      type,
    };
    setParticles((prev) => [...prev, newParticle]);

    // Auto-remove after animation
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== id));
    }, 600);
  }, []);

  // Expose spawn function globally for other components to call
  useEffect(() => {
    window.spawnXPParticle = spawnParticle;
    return () => {
      delete window.spawnXPParticle;
    };
  }, [spawnParticle]);

  if (particles.length === 0) return null;

  return (
    <div className="xp-particles-container">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`xp-particle xp-particle-${particle.type}`}
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
          }}
        >
          +{particle.amount}
        </div>
      ))}
    </div>
  );
};

export default XPParticles;
