import {
  Volume2, Star, Sparkles, BookOpen, Home, MessageCircle, Layers, Plane,
  Pencil, TrendingUp, Award, Trophy, Flame, Zap, Target, Coins,
} from "lucide-react";
import { speak, speechSupported } from "./speech";

const ICONS = {
  Sparkles, BookOpen, Home, MessageCircle, Layers, Plane, Pencil,
  TrendingUp, Award, Trophy, Flame, Zap, Target, Coins, Star,
};

export function Icon({ name, size = 18, ...rest }) {
  const C = ICONS[name] || Star;
  return <C size={size} {...rest} />;
}

// Arabic text (RTL + Arabic font)
export function Ar({ children, className = "" }) {
  return (
    <span dir="rtl" lang="ar" className={`ar-text ${className}`}>
      {children}
    </span>
  );
}

// Urdu text (RTL)
export function Ur({ children, className = "" }) {
  return (
    <span dir="rtl" lang="ur" className={`ur-text ${className}`}>
      {children}
    </span>
  );
}// ui.jsx mein:
export function AudioButton({ text, slow = false, label }) {
  return (
    <button type="button" className="ar-audio" onClick={() => speak(text, slow ? 0.6 : 1.0)}>
      <Volume2 size={16} /> {label && <span>{label}</span>}
    </button>
  );
}
export function Stars({ count, size = 18 }) {
  return (
    <span className="ar-stars">
      {[1, 2, 3].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= count ? "on" : ""}
          fill={i <= count ? "currentColor" : "none"}
        />
      ))}
    </span>
  );
}

export function Bar({ pct }) {
  return (
    <div className="ar-bar">
      <span style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
    </div>
  );
}