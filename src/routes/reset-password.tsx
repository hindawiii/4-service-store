import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import logoIcon from "@/assets/logo-icon.png";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "تعيين كلمة مرور جديدة | inservice" }, { name: "robots", content: "noindex" }] }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") setReady(true);
    });
    if (window.location.hash.includes("type=recovery")) setReady(true);
    supabase.auth.getSession().then(({ data: s }) => { if (s.session) setReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) { toast.error("كلمتا المرور غير متطابقتين."); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) { toast.error("تعذّر الحفظ. اطلب رابطاً جديداً وأعد المحاولة."); return; }
    toast.success("تم تغيير كلمة المرور بنجاح.");
    navigate({ to: "/services" });
  }

  const input = "h-12 w-full rounded-panel border border-border bg-card px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary/60";
  return (
    <div dir="rtl" className="mx-auto min-h-screen w-full max-w-md bg-background px-4 py-12">
      <img src={logoIcon} alt="شعار inservice" width={56} height={56} className="mb-4 size-14" />
      <h1 className="text-2xl font-bold text-foreground">تعيين كلمة مرور جديدة</h1>
      {!ready ? (
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          افتح هذه الصفحة من الرابط المرسل إلى بريدك. إذا انتهت صلاحية الرابط{" "}
          <Link to="/auth" className="text-primary hover:underline">اطلب رابطاً جديداً</Link>.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-3">
          <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="كلمة المرور الجديدة" aria-label="كلمة المرور الجديدة" className={input} />
          <input type="password" required minLength={6} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="تأكيد كلمة المرور" aria-label="تأكيد كلمة المرور" className={input} />
          <button type="submit" disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-panel bg-primary text-sm font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60">
            {busy && <Loader2 className="size-4 animate-spin" />}
            حفظ كلمة المرور
          </button>
        </form>
      )}
    </div>
  );
}
