import React from "react";
import { useGamification } from "../../contexts/GamificationContext";
import { Trophy, Zap, Flame, Coins, ArrowRight } from "lucide-react";
import "./GameHeader.css";

const GameHeader = () => {
  const {
    level,
    levelTitle,
    xp,
    streak,
    coins,
    getLevelProgress,
    getXPToNextLevel,
  } = useGamification();

  const progress = getLevelProgress();
  const toNext = getXPToNextLevel();

  return (
    <div className="game-header">
      <div className="game-hud">
        {/* Level */}
        <div className="hud-chip hud-level">
          <div className="hud-icon">
            <Trophy size={16} />
          </div>
          <div className="hud-body">
            <span className="hud-label">Level {level}</span>
            <span className="hud-value">{levelTitle}</span>
          </div>
        </div>

        {/* XP bar */}
        <div className="hud-xp">
          <div className="hud-xp-top">
            <span className="hud-xp-label">
              <Zap size={13} />
              {xp.toLocaleString()} XP
            </span>
            <span className="hud-xp-next">
              {toNext > 0 ? (
                <>
                  {toNext.toLocaleString()} to go
                  <ArrowRight size={12} />
                </>
              ) : (
                "Max"
              )}
            </span>
          </div>
          <div
            className="hud-xp-track"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Level ${level} progress`}
          >
            <div className="hud-xp-fill" style={{ width: `${progress}%` }}>
              <span className="hud-xp-shine" />
            </div>
          </div>
        </div>

        {/* Streak */}
        <div className="hud-chip hud-streak">
          <div className="hud-icon">
            <Flame size={16} />
          </div>
          <div className="hud-body">
            <span className="hud-label">Streak</span>
            <span className="hud-value num">{streak}</span>
          </div>
        </div>

        {/* Coins */}
        <div className="hud-chip hud-coins">
          <div className="hud-icon">
            <Coins size={16} />
          </div>
          <div className="hud-body">
            <span className="hud-label">Coins</span>
            <span className="hud-value num">{coins.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameHeader;
