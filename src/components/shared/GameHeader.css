import React from 'react';
import { useGamification } from '../../contexts/GamificationContext';
import { Trophy, Zap, Flame, Coins } from 'lucide-react';
import './GameHeader.css';

const GameHeader = () => {
  const { level, xp, streak, coins, getLevelProgress, getXPToNextLevel } = useGamification();
  const progress = getLevelProgress();

  return (
    <div className="game-header">
      <div className="game-stats">
        <div className="game-stat level-stat">
          <div className="stat-icon level-icon">
            <Trophy size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Level</span>
            <span className="stat-value">{level}</span>
          </div>
        </div>

        <div className="game-stat xp-stat">
          <div className="stat-icon xp-icon">
            <Zap size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">XP</span>
            <span className="stat-value">{xp}</span>
          </div>
          <div className="xp-bar-container">
            <div className="xp-bar" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="game-stat streak-stat">
          <div className="stat-icon streak-icon">
            <Flame size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Streak</span>
            <span className="stat-value">{streak}🔥</span>
          </div>
        </div>

        <div className="game-stat coins-stat">
          <div className="stat-icon coins-icon">
            <Coins size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Coins</span>
            <span className="stat-value">{coins}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameHeader;
