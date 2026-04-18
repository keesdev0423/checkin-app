"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/common/Logo";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAuth } from "@/hooks/use-auth";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { ShieldCheck, ScanLine, Fingerprint, QrCode, Eye, EyeOff, ArrowRight, Building2, GraduationCap, Dumbbell } from "lucide-react";

const formSchema = z.object({
  id: z.string().min(1, { message: "ID requerido." }),
  password: z.string().min(1, { message: "Contraseña requerida." }),
});

const features = [
  { icon: ScanLine,    label: "Reconocimiento facial en tiempo real" },
  { icon: QrCode,      label: "Acceso rápido por código QR" },
  { icon: Fingerprint, label: "Registro de huella dactilar" },
  { icon: ShieldCheck, label: "Dashboard con estadísticas e IA" },
];

const industries = [
  { icon: Building2,      label: "Empresas" },
  { icon: GraduationCap,  label: "Colegios" },
  { icon: Dumbbell,       label: "Gimnasios" },
];

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useLanguage();
  const { login } = useAuth();
  const [showPass, setShowPass] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { id: "", password: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    const success = await login(values.id, values.password);
    setLoading(false);
    if (success) {
      toast({ title: "Bienvenido", description: "Sesión iniciada correctamente." });
      router.push("/admin");
    } else {
      toast({ variant: "destructive", title: "Acceso denegado", description: "ID o contraseña incorrectos." });
    }
  }

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-background">

      {/* ── Grid background ── */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      {/* ── Glow orbs ── */}
      <div className="absolute top-[-15%] left-[-5%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      {/* ── LEFT PANEL (info) ── */}
      <div className="hidden lg:flex lg:w-[52%] flex-col justify-between p-12 relative">
        <Logo size="lg" />

        <div className="space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/25 bg-primary/8 text-primary text-xs font-semibold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Sistema activo
            </div>
            <h1 className="text-5xl xl:text-6xl font-black leading-[1.05] tracking-tight text-foreground"
                style={{ fontFamily: "'Syne', sans-serif" }}>
              Control de<br />
              <span className="gradient-text">Acceso</span><br />
              Inteligente
            </h1>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed max-w-md">
              Gestiona la asistencia de tu organización con tecnología biométrica, QR e inteligencia artificial — todo en un solo lugar.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-card/60 border border-border/60 backdrop-blur-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground font-medium leading-tight">{label}</span>
              </div>
            ))}
          </div>

          {/* Industries */}
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3">Ideal para</p>
            <div className="flex gap-3">
              {industries.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-secondary/50 text-xs text-muted-foreground">
                  <Icon className="w-3.5 h-3.5 text-primary" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom brand */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground/50">
          <ShieldCheck className="w-4 h-4 text-primary/40" />
          <span>CheckIn — Developed by <span className="text-primary/60 font-semibold">Noxo</span></span>
        </div>
      </div>

      {/* ── RIGHT PANEL (form) ── */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 relative">

        {/* Top bar mobile */}
        <div className="absolute top-5 left-5 lg:hidden">
          <Logo size="sm" />
        </div>
        <div className="absolute top-5 right-5 z-10">
          <LanguageSwitcher />
        </div>

        <div className="w-full max-w-[400px]">

          {/* Card header */}
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-2xl font-black text-foreground mb-1"
                style={{ fontFamily: "'Syne', sans-serif" }}>
              Iniciar sesión
            </h2>
            <p className="text-muted-foreground text-sm">
              Ingresa tus credenciales para acceder al panel
            </p>
          </div>

          {/* Form card */}
          <div className="glass-card rounded-2xl p-7 hover-lift">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">

                <FormField
                  control={form.control}
                  name="id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        ID de usuario
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ingresa tu ID"
                          autoComplete="username"
                          className="h-11 bg-input border-border/60 text-foreground placeholder:text-muted-foreground/40 focus:border-primary/60 focus:ring-primary/20 focus:ring-2 transition-all"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Contraseña
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={showPass ? "text" : "password"}
                            placeholder="••••••••"
                            autoComplete="current-password"
                            className="h-11 bg-input border-border/60 text-foreground placeholder:text-muted-foreground/40 focus:border-primary/60 focus:ring-primary/20 focus:ring-2 transition-all pr-10"
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPass(p => !p)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 font-bold text-sm tracking-wide btn-glow bg-primary text-primary-foreground hover:bg-primary/90 transition-all rounded-xl mt-2"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                      Verificando...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Ingresar al sistema
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </Button>

              </form>
            </Form>
          </div>

          {/* Register link */}
          <p className="mt-5 text-center text-sm text-muted-foreground">
            ¿No tienes cuenta?{" "}
            <Link href="/register" className="text-primary font-semibold hover:underline underline-offset-4 transition-colors">
              Registrarse aquí
            </Link>
          </p>

          {/* Divider */}
          <div className="mt-8 flex items-center gap-3">
            <div className="flex-1 h-px bg-border/60" />
            <span className="text-xs text-muted-foreground/40 font-medium">o usa el terminal</span>
            <div className="flex-1 h-px bg-border/60" />
          </div>

          {/* Terminal link */}
          <Link href="/terminal" className="mt-4 flex items-center justify-center gap-2 w-full h-11 rounded-xl border border-border/60 bg-secondary/30 text-sm text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all">
            <ScanLine className="w-4 h-4 text-primary" />
            Abrir terminal de escaneo
          </Link>

        </div>
      </div>
    </div>
  );
}
