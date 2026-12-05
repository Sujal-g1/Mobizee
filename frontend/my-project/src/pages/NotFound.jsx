import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPinOff,
  Home,
  ArrowLeft,
  Search,
  Play,
  RotateCcw,
  Trophy,
  Sparkles,
} from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  // Mini-Game State ("Mobizee Detour Dash")
  const [gameState, setGameState] = useState("idle"); // "idle" | "playing" | "gameover"
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem("mobizee_404_highscore") || 0);
  });

  // Physics refs for smooth 60fps loop
  const busYRef = useRef(0);
  const velocityYRef = useRef(0);
  const isJumpingRef = useRef(false);
  const obstacleXRef = useRef(900); // tracked in pixels for responsive accuracy
  const scoreRef = useRef(0);
  const speedMultiplierRef = useRef(1);
  const rafRef = useRef(null);

  // DOM refs for direct GPU transform updates & responsive measurements
  const arenaRef = useRef(null);
  const playerBusRef = useRef(null);
  const obstacleRef = useRef(null);

  const handleGoHome = () => {
    const token = localStorage.getItem("token");
    navigate(token ? "/homepage" : "/");
  };

  const triggerJump = useCallback(() => {
    if (gameState !== "playing") return;
    if (!isJumpingRef.current) {
      isJumpingRef.current = true;
      velocityYRef.current = 13.5;
    }
  }, [gameState]);

  const startGame = () => {
    const arenaWidth = arenaRef.current?.offsetWidth || 800;
    busYRef.current = 0;
    velocityYRef.current = 0;
    isJumpingRef.current = false;
    obstacleXRef.current = arenaWidth + 40;
    scoreRef.current = 0;
    speedMultiplierRef.current = 1;
    setScore(0);
    setGameState("playing");
  };

  // Keyboard (Space / ArrowUp) support
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        if (gameState === "playing") {
          triggerJump();
        } else {
          startGame();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gameState, triggerJump]);

  // Responsive 60fps Game Loop (pixel-accurate across mobile & wide desktop)
  useEffect(() => {
    if (gameState !== "playing") return;

    const gravity = 0.68;

    const loop = () => {
      const arena = arenaRef.current;
      const busEl = playerBusRef.current;
      const obsEl = obstacleRef.current;
      if (!arena || !busEl || !obsEl) return;

      const arenaWidth = arena.offsetWidth;
      // Base speed scales proportionally with screen width so reaction time stays fair
      const baseSpeed = Math.max(4.5, arenaWidth * 0.0075);
      const currentSpeed = baseSpeed * speedMultiplierRef.current;

      // 1. Update Bus Jump Physics
      if (isJumpingRef.current) {
        busYRef.current += velocityYRef.current;
        velocityYRef.current -= gravity;

        if (busYRef.current <= 0) {
          busYRef.current = 0;
          velocityYRef.current = 0;
          isJumpingRef.current = false;
        }
      }

      // 2. Move Obstacle Left in Pixels
      obstacleXRef.current -= currentSpeed;
      if (obstacleXRef.current < -40) {
        // Random gap scales with screen width
        const randomGap = arenaWidth * (0.1 + Math.random() * 0.35);
        obstacleXRef.current = arenaWidth + randomGap;
        scoreRef.current += 10;
        setScore(scoreRef.current);
        speedMultiplierRef.current = Math.min(2.1, 1 + scoreRef.current * 0.003);
      }

      // 3. Apply GPU Transforms
      const tilt = isJumpingRef.current
        ? Math.max(-14, Math.min(14, -velocityYRef.current * 1.05))
        : 0;
      busEl.style.transform = `translateY(${-busYRef.current}px) rotate(${tilt}deg)`;
      obsEl.style.transform = `translateX(${obstacleXRef.current}px)`;

      // 4. Exact Bounding-Box Collision Detection (forgiving 6px padding)
      const busRect = busEl.getBoundingClientRect();
      const obsRect = obsEl.getBoundingClientRect();

      const hitX =
        busRect.right - 8 > obsRect.left + 5 &&
        busRect.left + 8 < obsRect.right - 5;
      const hitY = busRect.bottom - 5 > obsRect.top + 5;

      if (hitX && hitY) {
        setGameState("gameover");
        if (scoreRef.current > highScore) {
          setHighScore(scoreRef.current);
          localStorage.setItem("mobizee_404_highscore", String(scoreRef.current));
        }
        return;
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [gameState, highScore]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white flex items-center justify-center px-3 sm:px-6 lg:px-10 py-6 sm:py-10 overflow-hidden relative">
      {/* Ambient Glowing Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl" />

      {/* Wider Responsive Container (max-w-5xl) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-5xl rounded-3xl bg-white/10 backdrop-blur-xl border border-white/15 shadow-2xl p-5 sm:p-8 lg:p-10 relative z-10"
      >
        {/* Top Status Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-400/30 px-3.5 py-1 text-xs font-bold tracking-wider uppercase text-amber-300">
            <MapPinOff className="h-3.5 w-3.5" />
            Route 404 • Off Grid
          </span>

          <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-300">
            <span className="inline-flex items-center gap-1 text-amber-300">
              <Trophy className="h-4 w-4" /> Best: {highScore}
            </span>
            <span className="rounded-lg bg-white/10 px-3 py-1 text-emerald-300 font-mono">
              Score: {score}
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-6">
          <motion.h1
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-emerald-200 to-amber-300 bg-clip-text text-transparent"
          >
            404 • Detour!
          </motion.h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            This bus stop doesn&apos;t exist on the Mobizee map. Jump the road
            cones while you wait for the next shuttle!
          </p>
        </div>

        {/* Wider & Taller Responsive Game Arena */}
        <div
          ref={arenaRef}
          onPointerDown={gameState === "playing" ? triggerJump : undefined}
          className="relative h-52 sm:h-60 md:h-64 w-full rounded-2xl bg-gradient-to-b from-sky-950/85 via-slate-900/90 to-slate-800 border border-white/15 overflow-hidden select-none touch-manipulation cursor-pointer shadow-inner"
        >
          {/* Twinkling Stars & Moon */}
          <div className="absolute top-4 right-8 h-7 w-7 rounded-full bg-amber-200/80 shadow-[0_0_24px_rgba(253,230,138,0.65)]" />
          <div className="absolute top-6 left-[15%] h-1.5 w-1.5 rounded-full bg-white/60 animate-pulse" />
          <div className="absolute top-10 left-[38%] h-1.5 w-1.5 rounded-full bg-emerald-300/60 animate-pulse" />
          <div className="absolute top-5 left-[62%] h-1 w-1 rounded-full bg-white/50" />
          <div className="absolute top-12 left-[80%] h-1.5 w-1.5 rounded-full bg-amber-200/50 animate-pulse" />

          {/* Moving City Skyline Silhouette */}
          <motion.div
            animate={
              gameState === "playing" || gameState === "idle"
                ? { x: ["0%", "-50%"] }
                : {}
            }
            transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
            className="absolute bottom-10 left-0 flex w-[200%] items-end opacity-30 pointer-events-none"
          >
            {[
              "h-16 w-12",
              "h-24 w-14",
              "h-14 w-16",
              "h-28 w-12",
              "h-20 w-20",
              "h-16 w-12",
              "h-24 w-14",
              "h-14 w-16",
              "h-28 w-12",
              "h-20 w-20",
              "h-16 w-12",
              "h-24 w-14",
              "h-14 w-16",
              "h-28 w-12",
              "h-20 w-20",
              "h-16 w-12",
              "h-24 w-14",
              "h-14 w-16",
              "h-28 w-12",
              "h-20 w-20",
            ].map((size, idx) => (
              <div
                key={idx}
                className={`${size} mx-2 rounded-t-md bg-slate-400/50 border-t border-white/20`}
              />
            ))}
          </motion.div>

          {/* Player Animated Mobizee Bus (Responsive left offset) */}
          <div
            ref={playerBusRef}
            style={{ bottom: "38px" }}
            className="absolute left-6 sm:left-12 md:left-16 z-20 will-change-transform"
          >
            <motion.div
              animate={
                gameState !== "gameover" ? { y: [0, -2, 0] } : { rotate: -6 }
              }
              transition={{ repeat: Infinity, duration: 0.35 }}
              className="relative"
            >
              {/* Headlight Beam */}
              <div
                className="absolute -right-14 sm:-right-20 top-4 h-7 w-16 sm:w-24 bg-gradient-to-r from-amber-300/50 to-transparent pointer-events-none"
                style={{ clipPath: "polygon(0 30%, 100% 0, 100% 100%, 0 70%)" }}
              />

              {/* Custom SVG Mobizee Bus (scales smoothly on mobile vs desktop) */}
              <svg
                className="w-16 h-9 sm:w-20 sm:h-11"
                viewBox="0 0 68 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="2" y="4" width="60" height="25" rx="6" fill="#10B981" />
                <rect x="8" y="2" width="46" height="4" rx="2" fill="#34D399" />
                <rect x="8" y="9" width="11" height="9" rx="2" fill="#E0F2FE" />
                <rect x="22" y="9" width="11" height="9" rx="2" fill="#E0F2FE" />
                <rect x="36" y="9" width="11" height="9" rx="2" fill="#E0F2FE" />
                <path
                  d="M50 9H57C58.6569 9 60 10.3431 60 12V18H50V9Z"
                  fill="#BAE6FD"
                />
                <rect x="2" y="21" width="60" height="3" fill="#FBBF24" />
                <circle cx="61" cy="24" r="2.2" fill="#FEF08A" />
                <circle
                  cx="16"
                  cy="30"
                  r="5.5"
                  fill="#0F172A"
                  stroke="#94A3B8"
                  strokeWidth="2"
                />
                <circle
                  cx="48"
                  cy="30"
                  r="5.5"
                  fill="#0F172A"
                  stroke="#94A3B8"
                  strokeWidth="2"
                />
              </svg>
            </motion.div>
          </div>

          {/* Moving Road Hazard Obstacle */}
          {gameState !== "idle" && (
            <div
              ref={obstacleRef}
              style={{ left: 0, bottom: "38px" }}
              className="absolute z-20 will-change-transform"
            >
              <svg
                className="w-6 h-7 sm:w-7 sm:h-8"
                viewBox="0 0 26 30"
                fill="none"
              >
                <path d="M13 2L21 26H5L13 2Z" fill="#F97316" />
                <path d="M9.5 12H16.5L18 17H8L9.5 12Z" fill="#FFFFFF" />
                <rect x="2" y="26" width="22" height="3.5" rx="1.5" fill="#EA580C" />
              </svg>
            </div>
          )}

          {/* Asphalt Road + Animated Dashed Lane */}
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-slate-800 border-t border-slate-600 flex items-center overflow-hidden">
            <motion.div
              animate={gameState !== "gameover" ? { x: ["0%", "-50%"] } : {}}
              transition={{ repeat: Infinity, duration: 1.3, ease: "linear" }}
              className="flex w-[200%] gap-8 px-4"
            >
              {Array.from({ length: 32 }).map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 w-10 shrink-0 rounded-full bg-amber-300/75"
                />
              ))}
            </motion.div>
          </div>

          {/* Start / Game Over Overlay Inside Arena */}
          {gameState !== "playing" && (
            <div className="absolute inset-0 z-30 bg-slate-950/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center">
              {gameState === "gameover" ? (
                <>
                  <p className="text-lg sm:text-xl font-extrabold text-amber-300">
                    Bumped a Traffic Cone!
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 mb-3.5">
                    Final Score:{" "}
                    <span className="font-bold text-white">{score}</span>
                  </p>
                  <button
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      startGame();
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm px-6 py-2.5 shadow-lg transition active:scale-95 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Drive Again (Tap / Space)
                  </button>
                </>
              ) : (
                <>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-200 mb-3 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    Tap screen or press{" "}
                    <kbd className="px-1.5 py-0.5 bg-white/15 rounded text-xs">
                      Space
                    </kbd>{" "}
                    to jump cones
                  </p>
                  <button
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      startGame();
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm px-6 py-2.5 shadow-lg transition active:scale-95 cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Start Detour Dash
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Navigation Actions */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 px-6 py-3 text-sm font-semibold text-white transition active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous Stop
          </button>

          <button
            onClick={handleGoHome}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 px-8 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition active:scale-95 cursor-pointer"
          >
            <Home className="h-4 w-4" />
            Back to Mobizee Home
          </button>

          {/* <button
            onClick={() => navigate("/routesearch")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 hover:bg-emerald-500/25 px-6 py-3 text-sm font-semibold text-emerald-200 transition active:scale-95 cursor-pointer"
          >
            <Search className="h-4 w-4" />
            Find Bus Routes
          </button> */}
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;