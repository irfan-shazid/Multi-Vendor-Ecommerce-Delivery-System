"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Surface Card ────────────────────────────────────────────────────────────

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

export function GlassCard({ children, className, delay = 0, hover = true }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      whileHover={hover ? { y: -3 } : undefined}
      className={cn(
        "relative rounded-xl border border-border bg-card",
        "shadow-sm hover:shadow-md transition-shadow duration-300",
        className
      )}
    >
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

// ─── Bento Grid ──────────────────────────────────────────────────────────────

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
  columns?: 2 | 3 | 4;
}

export function BentoGrid({ children, className, columns = 4 }: BentoGridProps) {
  const colsClass = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <div className={cn("grid grid-cols-1 gap-5", colsClass[columns], className)}>
      {React.Children.map(children, (child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: index * 0.06,
            ease: "easeOut",
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

// ─── Bento Card ──────────────────────────────────────────────────────────────

interface BentoCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { direction: "up" | "down"; value: number };
  className?: string;
  gradient?: string;
}

export function BentoCard({
  title,
  value,
  icon,
  trend,
  className,
  gradient = "from-primary/10 to-primary/5",
}: BentoCardProps) {
  return (
    <GlassCard className={cn("p-5", className)}>
      <div
        className={`absolute inset-x-0 top-0 h-px rounded-t-xl bg-gradient-to-r ${gradient} opacity-80`}
      />
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-2xl font-bold tracking-tight tabular-nums">{value}</p>
            {trend && (
              <p
                className={cn(
                  "text-xs font-semibold flex items-center gap-1",
                  trend.direction === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                )}
              >
                {trend.direction === "up" ? "↑" : "↓"} {trend.value}%
                <span className="text-muted-foreground font-normal">vs last month</span>
              </p>
            )}
          </div>
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/10">
            {icon}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

// ─── Tilt Card ───────────────────────────────────────────────────────────────

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export function TiltCard({ children, className }: TiltCardProps) {
  const [rotateX, setRotateX] = React.useState(0);
  const [rotateY, setRotateY] = React.useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX(((y - centerY) / centerY) * 3.5);
    setRotateY(((centerX - x) / centerX) * 3.5);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn("transition-transform duration-200", className)}
    >
      {children}
    </motion.div>
  );
}

// ─── Animated Timeline ──────────────────────────────────────────────────────

interface TimelineItem {
  status: string;
  timestamp: string;
  description: string;
  completed?: boolean;
}

interface AnimatedTimelineProps {
  items: TimelineItem[];
}

export function AnimatedTimeline({ items }: AnimatedTimelineProps) {
  return (
    <div className="space-y-1">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="flex gap-4"
        >
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 500 }}
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold",
                item.completed
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground ring-1 ring-border"
              )}
            >
              {item.completed ? <Check className="w-4 h-4" /> : index + 1}
            </motion.div>
            {index < items.length - 1 && (
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className={cn(
                  "w-px h-12 origin-top",
                  item.completed ? "bg-primary/40" : "bg-border"
                )}
              />
            )}
          </div>
          <div className="pt-1 pb-6">
            <h4 className="font-semibold text-sm">{item.status}</h4>
            <p className="text-sm text-muted-foreground">{item.description}</p>
            <p className="text-xs text-muted-foreground/70 mt-1">{item.timestamp}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Page Transition ────────────────────────────────────────────────────────

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

// ─── Stat Card (for dashboards) ─────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { direction: "up" | "down"; value: number };
  gradient?: string;
}

export function StatCard({ title, value, icon, trend, gradient }: StatCardProps) {
  return (
    <BentoCard title={title} value={value} icon={icon} trend={trend} gradient={gradient} />
  );
}
