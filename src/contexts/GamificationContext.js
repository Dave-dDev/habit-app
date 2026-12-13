import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { saveToStorage, getFromStorage } from "../utils/storageUtils";

const GamificationContext = createContext();

export const useGamification = () => {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error("useGamification must be used within GamificationProvider");
  }
  return context;
};

/* ============================================
   XP REWARDS
   ============================================ */

export const XP_ACTIONS = {
  subscription_added: { xp: 25, coins: 5, label: "Subscription tracked" },
  subscription_cancelled: { xp: 100, coins: 25, label: "Subscription cancelled" },
  statement_imported: { xp: 50, coins: 10, label: "Statement imported" },
  subscription_reviewed: { xp: 10, coins: 2, label: "Subscription reviewed" },
  daily_checkin: { xp: 15, coins: 3, label: "Daily check-in" },
};

/* ============================================
   ACHIEVEMENTS
   ============================================ */

export const ACHIEVEMENTS = [
  {
    id: "first_blood",
    name: "First Blood",
    description: "Track your first subscription",
    icon: "Swords",
    xp: 50,
    coins: 10,
    check: (s) => s.totalSubscriptions >= 1,
  },
  {
    id: "collector",
    name: "Collector",
    description: "Track 10 subscriptions at once",
    icon: "Layers",
    xp: 100,
    coins: 20,
    check: (s) => s.activeSubscriptions >= 10,
  },
  {
    id: "first_cut",
    name: "First Cut",
    description: "Cancel your first subscription",
    icon: "Scissors",
    xp: 100,
    coins: 25,
    check: (s) => s.cancelledCount >= 1,
  },
  {
    id: "serial_cutter",
    name: "Serial Cutter",
    description: "Cancel 5 subscriptions",
    icon: "Zap",
    xp: 250,
    coins: 60,
    check: (s) => s.cancelledCount >= 5,
  },
  {
    id: "detective",
    name: "Detective",
    description: "Import a bank statement",
    icon: "Search",
    xp: 75,
    coins: 15,
    check: (s) => s.hasImported,
  },
  {
    id: "penny_pincher",
    name: "Penny Pincher",
    description: "Reclaim $50 a month",
    icon: "PiggyBank",
    xp: 150,
    coins: 35,
    check: (s) => s.monthlySavings >= 50,
  },
  {
    id: "big_game",
    name: "Big Game",
    description: "Reclaim $200 a month",
    icon: "Trophy",
    xp: 400,
    coins: 100,
    check: (s) => s.monthlySavings >= 200,
  },
  {
    id: "regular",
    name: "Regular",
    description: "Check in 7 days in a row",
    icon: "Flame",
    xp: 200,
    coins: 50,
    check: (s) => s.streak >= 7,
  },
  {
    id: "veteran",
    name: "Veteran",
    description: "Reach level 5",
    icon: "Shield",
    xp: 300,
    coins: 75,
    check: (s) => s.level >= 5,
  },
];

/* ============================================
   LEVELS
   ============================================ */

export const LEVEL_TITLES = [
  "Rookie",
  "Saver",
  "Tracker",
  "Negotiator",
  "Cutter",
  "Strategist",
  "Tactician",
  "Operator",
  "Commander",
  "Legend",
];

/* XP required to REACH a level. Level 1 starts at zero. */
export const getXPForLevel = (lvl) =>
  lvl <= 1 ? 0 : Math.floor(100 * Math.pow(1.5, lvl - 2));

export const getLevelTitle = (lvl) =>
  LEVEL_TITLES[Math.min(Math.max(lvl - 1, 0), LEVEL_TITLES.length - 1)];

/* Pure: level is always derived from XP, never stored separately. */
export const calculateLevel = (currentXP) => {
  let lvl = 1;
  while (currentXP >= getXPForLevel(lvl + 1)) lvl++;
  return lvl;
};

const todayKey = () => new Date().toISOString().slice(0, 10);

const dayGap = (a, b) => {
  const d1 = new Date(a + "T00:00:00");
  const d2 = new Date(b + "T00:00:00");
  return Math.round((d2 - d1) / 86400000);
};

/* ============================================
   PROVIDER
   ============================================ */

export const GamificationProvider = ({ children }) => {
  const [xp, setXP] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastCheckin, setLastCheckin] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [coins, setCoins] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [hasImported, setHasImported] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const notifId = useRef(0);
  const prevLevel = useRef(1);

  /* ---- Derived level ---- */
  const level = useMemo(() => calculateLevel(xp), [xp]);

  /* ---- Load once ---- */
  useEffect(() => {
    const saved = getFromStorage("gamification");
    if (saved) {
      setXP(saved.xp || 0);
      setStreak(saved.streak || 0);
      setLastCheckin(saved.lastCheckin || null);
      setAchievements(saved.achievements || []);
      setCoins(saved.coins || 0);
      setHasImported(saved.hasImported || false);
      prevLevel.current = calculateLevel(saved.xp || 0);
    }
    setHydrated(true);
  }, []);

  /* ---- Persist: only after hydration, so a stale initial state
         can never overwrite what was just loaded. ---- */
  useEffect(() => {
    if (!hydrated) return;
    saveToStorage("gamification", {
      xp,
      streak,
      lastCheckin,
      achievements,
      coins,
      hasImported,
    });
  }, [hydrated, xp, streak, lastCheckin, achievements, coins, hasImported]);

  /* ---- Toast ---- */
  const showNotification = useCallback((type, message, meta = {}) => {
    const id = ++notifId.current;
    setNotifications((prev) => [...prev, { id, type, message, ...meta }]);
    /* Achievements and level-ups get longer: they carry a description. */
    const dwell =
      type === "achievement" || type === "levelUp" ? 6500 : 3200;
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, dwell);
  }, []);

  const dismissNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  /* ---- Level-up announcement, driven by derived level ---- */
  useEffect(() => {
    if (!hydrated) return;
    if (level > prevLevel.current) {
      showNotification("levelUp", `Level ${level} — ${getLevelTitle(level)}`, {
        level,
      });
      setConfettiTrigger((prev) => prev + 1);
    }
    prevLevel.current = level;
  }, [level, hydrated, showNotification]);

  /* ---- Award XP: pure updater, no side effects inside ---- */
  const addXP = useCallback(
    (amount, { silent = false } = {}) => {
      if (!amount) return;
      setXP((prev) => prev + amount);
      if (!silent && amount > 0) {
        showNotification("xp", `+${amount} XP`);
      }
    },
    [showNotification]
  );

  const addCoins = useCallback((amount) => {
    if (!amount) return;
    setCoins((prev) => prev + amount);
  }, []);

  /* ---- Award a named action ---- */
  const awardAction = useCallback(
    (actionKey) => {
      const action = XP_ACTIONS[actionKey];
      if (!action) return;
      addXP(action.xp);
      addCoins(action.coins);
    },
    [addXP, addCoins]
  );

  /* ---- Daily check-in ---- */
  const checkIn = useCallback(() => {
    if (!hydrated) return false;
    const today = todayKey();
    if (lastCheckin === today) return false;

    let nextStreak = 1;
    if (lastCheckin && dayGap(lastCheckin, today) === 1) {
      nextStreak = streak + 1;
    } else if (lastCheckin && dayGap(lastCheckin, today) === 0) {
      nextStreak = streak;
    }

    setStreak(nextStreak);
    setLastCheckin(today);
    addXP(XP_ACTIONS.daily_checkin.xp, { silent: true });
    addCoins(XP_ACTIONS.daily_checkin.coins);

    if (nextStreak > 1) {
      showNotification("streak", `${nextStreak} day streak`);
    }
    return true;
  }, [hydrated, lastCheckin, streak, addXP, addCoins, showNotification]);

  const incrementStreak = useCallback(() => {
    setStreak((prev) => prev + 1);
  }, []);

  const resetStreak = useCallback(() => setStreak(0), []);

  /* ---- Achievements ---- */
  const evaluateAchievements = useCallback(
    (stats) => {
      const unlocked = [];
      ACHIEVEMENTS.forEach((a) => {
        if (achievements.includes(a.id)) return;
        let met = false;
        try {
          met = a.check({ ...stats, level, streak });
        } catch {
          met = false;
        }
        if (met) unlocked.push(a);
      });

      if (unlocked.length === 0) return [];

      setAchievements((prev) => [
        ...prev,
        ...unlocked.map((a) => a.id).filter((id) => !prev.includes(id)),
      ]);

      unlocked.forEach((a) => {
        addXP(a.xp, { silent: true });
        addCoins(a.coins);
        showNotification("achievement", a.name, {
          description: a.description,
          icon: a.icon,
          xp: a.xp,
        });
      });

      if (unlocked.length > 0) {
        setConfettiTrigger((prev) => prev + 1);
      }

      return unlocked;
    },
    [achievements, level, streak, addXP, addCoins, showNotification]
  );

  const unlockAchievement = useCallback(
    (achievementId) => {
      if (achievements.includes(achievementId)) return;
      const a = ACHIEVEMENTS.find((x) => x.id === achievementId);
      if (!a) return;
      setAchievements((prev) => [...prev, achievementId]);
      addXP(a.xp, { silent: true });
      addCoins(a.coins);
      showNotification("achievement", a.name, {
        description: a.description,
        icon: a.icon,
        xp: a.xp,
      });
    },
    [achievements, addXP, addCoins, showNotification]
  );

  const markImported = useCallback(() => setHasImported(true), []);

  /* ---- Derived progress ---- */
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForLevel(level + 1);
  const span = nextLevelXP - currentLevelXP;

  const getLevelProgress = useCallback(() => {
    const progress = ((xp - currentLevelXP) / span) * 100;
    return Math.max(0, Math.min(progress, 100));
  }, [xp, currentLevelXP, span]);

  const getXPToNextLevel = useCallback(
    () => Math.max(0, nextLevelXP - xp),
    [nextLevelXP, xp]
  );

  const value = {
    xp,
    level,
    levelTitle: getLevelTitle(level),
    streak,
    achievements,
    coins,
    notifications,
    hasImported,
    hydrated,
    confettiTrigger,
    addXP,
    addCoins,
    awardAction,
    checkIn,
    incrementStreak,
    resetStreak,
    unlockAchievement,
    evaluateAchievements,
    markImported,
    showNotification,
    dismissNotification,
    getLevelProgress,
    getXPToNextLevel,
    currentLevelXP,
    nextLevelXP,
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
};
