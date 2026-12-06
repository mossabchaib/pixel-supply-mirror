
import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import {
  Truck,
  Mail,
  LockKeyhole,
  ArrowLeft,
  ShieldCheck,
  Boxes,
  PackageCheck,
  Eye,
  EyeOff,
  Activity,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { viewerOptions } from "@/features/auth/api/viewer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function LoginPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Arabic = RTL, French/English = LTR
  const isRTL = i18n.language.startsWith("ar");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error: signInError } =
      await supabase.auth.signInWithPassword({ email, password });

    if (signInError || !data.user) {
      setLoading(false);
      setError(t("auth.login.errors.invalidCredentials"));
      return;
    }

    try {
      // Makes sure the account is active and has a web role.
      await queryClient.fetchQuery(
        viewerOptions(data.user.id, data.user.email ?? "")
      );
    } catch {
      await supabase.auth.signOut();
      setLoading(false);
      setError(t("auth.login.errors.notAuthorized"));
      return;
    }

    await navigate({ to: "/dashboard" });
  }

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen bg-background lg:grid lg:grid-cols-2"
    >
      {/* Brand / Visual Section */}
      <div className="relative hidden overflow-hidden bg-slate-950 text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(37,99,235,0.22),transparent_55%)]" />
        <div className="absolute -bottom-32 -end-32 h-96 w-96 rounded-full border border-white/5" />
        <div className="absolute -bottom-20 -end-20 h-72 w-72 rounded-full border border-white/5" />

        <div className="relative z-10 flex items-center gap-3">
       <div className="flex h-11 w-11 items-center justify-center bg-transparent">
<img
  src="/Logo.png"
  alt="Smart Supply Chain Logo"
  className="h-full w-full object-contain"
/>
</div>
          <div>
            <p className="font-bold tracking-tight">
              {t("auth.login.brandName")}
            </p>
            <p className="text-xs text-slate-400">Smart Supply Chain</p>
          </div>
        </div>

        <div className="relative z-10 max-w-xl space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-300">
              <Activity className="h-3.5 w-3.5" />
              {t("auth.login.badge")}
            </div>

            <h1 className="text-4xl font-bold leading-[1.5] xl:text-5xl">
              {t("auth.login.heroTitle")}
              <span className="block text-blue-400">
                {t("auth.login.heroHighlight")}
              </span>
            </h1>

            <p className="max-w-md text-base leading-8 text-slate-400">
              {t("auth.login.heroDescription")}
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                icon: Boxes,
                title: t("auth.login.features.inventory.title"),
                desc: t("auth.login.features.inventory.desc"),
              },
              {
                icon: PackageCheck,
                title: t("auth.login.features.orders.title"),
                desc: t("auth.login.features.orders.desc"),
              },
              {
                icon: Truck,
                title: t("auth.login.features.delivery.title"),
                desc: t("auth.login.features.delivery.desc"),
              },
              {
                icon: ShieldCheck,
                title: t("auth.login.features.security.title"),
                desc: t("auth.login.features.security.desc"),
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                  <item.icon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">
          <span>Smart Supply Chain Platform</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>

      {/* Login Section */}
      <div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md space-y-8">

          {/* Mobile Brand */}
          <div className="flex flex-col items-center gap-3 lg:hidden">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <Truck className="h-7 w-7" />
            </div>
            <div className="text-center">
              <h1 className="text-xl font-bold">
                {t("auth.login.mobileTitle")}
              </h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Smart Supply Chain
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="mb-5 hidden h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary lg:flex">
              <LockKeyhole className="h-5 w-5" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight">
              {t("auth.login.welcomeTitle")}
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              {t("auth.login.welcomeSubtitle")}
            </p>
          </div>

          <Card className="border shadow-sm">
            <CardHeader className="space-y-1 pb-5">
              <CardTitle className="text-lg">
                {t("auth.login.cardTitle")}
              </CardTitle>
              <CardDescription>
                {t("auth.login.cardDescription")}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={onSubmit} className="space-y-5">

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">
                    {t("auth.login.email")}
                  </Label>
                  <div className="relative">
                    <Mail className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      dir="ltr"
                      placeholder="name@company.com"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 rounded-xl ps-10 text-start"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password">
                    {t("auth.login.password")}
                  </Label>
                  <div className="relative">
                    <LockKeyhole className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      dir="ltr"
                      placeholder="••••••••"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 rounded-xl ps-10 pe-10 text-start"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                      aria-label={
                        showPassword
                          ? t("auth.login.hidePassword")
                          : t("auth.login.showPassword")
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                  >
                    {error}
                  </div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  className="h-12 w-full gap-2 rounded-xl text-sm font-semibold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      {t("auth.login.submitting")}
                    </>
                  ) : (
                    <>
                      {t("auth.login.submit")}
                      <ArrowLeft className="h-4 w-4 ltr:rotate-180" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-green-600" />
            <span>{t("auth.login.secureNote")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
