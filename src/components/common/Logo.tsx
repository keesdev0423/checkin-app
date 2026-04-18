import { ShieldCheck } from "lucide-react";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { icon: "h-5 w-5", text: "text-lg", gap: "gap-2" },
    md: { icon: "h-7 w-7", text: "text-2xl", gap: "gap-2.5" },
    lg: { icon: "h-9 w-9", text: "text-3xl", gap: "gap-3" },
  };
  const s = sizes[size];
  return (
    <div className={`flex items-center ${s.gap}`}>
      <div className="relative">
        <div className="absolute inset-0 bg-primary/30 blur-md rounded-lg" />
        <div className="relative bg-primary/10 border border-primary/30 rounded-lg p-1.5">
          <ShieldCheck className={`${s.icon} text-primary`} />
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${s.text} font-black tracking-tight text-foreground`}
          style={{ fontFamily: "'Syne', sans-serif" }}>
          Check<span className="text-primary">In</span>
        </span>
        <span className="text-[9px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          Control de Acceso
        </span>
      </div>
    </div>
  );
}
