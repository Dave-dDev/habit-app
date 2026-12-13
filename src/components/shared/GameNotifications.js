import React from "react";
import { useGamification } from "../../contexts/GamificationContext";
import {
  Trophy,
  Zap,
  Flame,
  X,
  Swords,
  Layers,
  Scissors,
  Search,
  PiggyBank,
  Shield,
  Star,
} from "lucide-react";
import "./GameNotifications.css";

const ICONS = {
  Swords,
  Layers,
  Scissors,
  Zap,
  Search,
  PiggyBank,
  Trophy,
  Flame,
  Shield,
  Star,
};

const GameNotifications = () => {
  const { notifications, dismissNotification } = useGamification();

  if (!notifications || notifications.length === 0) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {notifications.map((n) => {
        const Icon = ICONS[n.icon] || (n.type === "achievement" ? Trophy : Zap);

        return (
          <div key={n.id} className={`toast toast-${n.type}`}>
            <div className="toast-icon">
              <Icon size={18} />
            </div>

            <div className="toast-body">
              {n.type === "achievement" && (
                <span className="toast-eyebrow">Achievement unlocked</span>
              )}
              {n.type === "levelUp" && (
                <span className="toast-eyebrow">Level up</span>
              )}
              {n.type === "streak" && (
                <span className="toast-eyebrow">Streak</span>
              )}

              <span className="toast-title">{n.message}</span>

              {n.description && (
                <span className="toast-desc">{n.description}</span>
              )}

              {n.xp > 0 && (
                <span className="toast-reward">
                  <Zap size={11} />+{n.xp} XP
                </span>
              )}
            </div>

            <button
              className="toast-close"
              onClick={() => dismissNotification(n.id)}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default GameNotifications;
