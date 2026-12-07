import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowRight, Eye, EyeOff, Loader2, MailCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import logoIcon from "@/assets/logo-icon.png";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "تسجيل الدخول | inservice" },
      { name: "description", content: "سجّل دخولك أو أنشئ حساباً جديداً لطلب الخدمات الرقمية ومتابعة طلباتك." },
      { property: "og:title", content: "تسجيل الدخول | inservice" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:description", content: "أنشئ حسابك لطلب الخدمات ومتابعة الطلبات." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [showPass, setShowPass] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/cart" });
    });
  }, [navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSent("أرسلنا رابط استعادة كلمة المرور إلى بريدك. افتحه من نفس الجهاز.");
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        setSent("تم إنشاء الحساب! افتح بريدك واضغط رابط التأكيد ثم سجّل الدخول.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("مرحباً بعودتك!");
        navigate({ to: "/cart" });
      }
    } catch (err) {
      toast.error(arabicError(err));
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    const res = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (res.error) toast.error("تعذّر تسجيل الدخول عبر Google");
  }

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-background">
      <div className="hero-surface border-b border-border">
        <div className="mx-auto w-full max-w-md px-4 py-6">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
            <ArrowRight className="size-4" strokeWidth={1.5} />
            الرئيسية
          </Link>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md px-4 py-10">
        <img src={logoIcon} alt="شعار inservice" width={56} height={56} className="mb-4 size-14" />
        <h1 className="text-2xl font-bold text-foreground">
          {mode === "signin" ? "تسجيل الدخول" : mode === "signup" ? "إنشاء حساب" : "استعادة كلمة المرور"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "forgot" ? "اكتب بريدك وسنرسل لك رابطاً لتعيين كلمة مرور جديدة." : "للوصول إلى السلة ومتابعة طلباتك."}
        </p>

        {sent && (
          <div role="status" className="mt-6 flex gap-3 rounded-panel border border-primary/40 bg-primary/10 p-4 text-sm leading-7 text-foreground">
            <MailCheck className="mt-1 size-5 shrink-0 text-primary" strokeWidth={1.5} />
            {sent}
          </div>
        )}

        {mode !== "forgot" && (<>
        <button
          type="button"
          onClick={google}
          className="mt-6 w-full rounded-panel border border-border bg-card px-4 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary/50"
        >
          المتابعة باستخدام Google
        </button>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" /> أو <span className="h-px flex-1 bg-border" />
        </div>
        </>)}

        <form onSubmit={submit} className="space-y-3">
          {mode === "signup" && (
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="الاسم الكامل"
              className="h-12 w-full rounded-panel border border-border bg-card px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/60"
            />
          )}
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="البريد الإلكتروني"
            className="h-12 w-full rounded-panel border border-border bg-card px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/60"
          />
          {mode !== "forgot" && (
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="كلمة المرور"
                aria-label="كلمة المرور"
                className="h-12 w-full rounded-panel border border-border bg-card px-4 pl-12 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/60"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
              >
                {showPass ? <EyeOff className="size-5" strokeWidth={1.5} /> : <Eye className="size-5" strokeWidth={1.5} />}
              </button>
            </div>
          )}
          {mode === "signin" && (
            <button type="button" onClick={() => { setMode("forgot"); setSent(null); }} className="text-xs text-primary hover:underline">
              نسيت كلمة المرور؟
            </button>
          )}
          <button
            type="submit"
            disabled={busy}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-panel bg-primary text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {busy && <Loader2 className="size-4 animate-spin" />}
            {mode === "signin" ? "دخول" : mode === "signup" ? "إنشاء حساب" : "إرسال رابط الاستعادة"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setSent(null); }}
          className="mt-5 w-full text-center text-sm text-muted-foreground hover:text-primary"
        >
          {mode === "signin" ? "ليس لديك حساب؟ أنشئ حساباً" : mode === "forgot" ? "العودة لتسجيل الدخول" : "لديك حساب؟ سجّل الدخول"}
        </button>
      </div>
    </div>
  );
}
function arabicError(err: unknown): string {
  const m = err instanceof Error ? err.message : "";
  if (/invalid login credentials/i.test(m)) return "البريد أو كلمة المرور غير صحيحة.";
  if (/email not confirmed/i.test(m)) return "لم يتم تأكيد بريدك بعد. افتح رسالة التأكيد أولاً.";
  if (/already registered|already exists/i.test(m)) return "هذا البريد مسجّل مسبقاً. سجّل الدخول أو استعد كلمة المرور.";
  if (/rate limit|too many/i.test(m)) return "محاولات كثيرة. انتظر قليلاً ثم أعد المحاولة.";
  if (/password/i.test(m)) return "كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل مع أرقام.";
  return "حدث خطأ غير متوقع. أعد المحاولة.";
}
