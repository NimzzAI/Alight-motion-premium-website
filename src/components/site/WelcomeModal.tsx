import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "amp-welcome-dismissed";

export function WelcomeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    let interacted = false;

    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      return;
    }

    const handleInteraction = () => {
      if (interacted) return;
      interacted = true;
      timer = setTimeout(() => {
        setOpen(true);
      }, 12000);
    };

    window.addEventListener("scroll", handleInteraction, { passive: true, once: true });
    window.addEventListener("pointerdown", handleInteraction, { passive: true, once: true });

    return () => {
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("pointerdown", handleInteraction);
      if (timer) clearTimeout(timer);
    };
  }, []);

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setOpen(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) dismiss();
      }}
    >
      <DialogContent className="ink-float max-w-md gap-0 overflow-hidden rounded-card border border-rule bg-paper p-0">
        <div className="relative aspect-[16/9] w-full border-b border-rule bg-paper-2">
          <img
            src={siteConfig.thumbnail}
            alt="Ilustrasi Alight Motion Premium Creator"
            width={1280}
            height={800}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6">
          <DialogHeader>
            <DialogTitle className="text-left font-display text-xl font-bold text-ink">
              Utilitas Aktivasi Komunitas oleh Nimzz
            </DialogTitle>
            <DialogDescription className="space-y-2.5 pt-2 text-left text-sm leading-relaxed text-ink-2">
              <span className="block">
                Layanan ini dirancang sepenuhnya gratis untuk komunitas kreator dan dilarang keras
                untuk diperjualbelikan kembali.
              </span>
              <span className="block">
                Didukung sistem failover otomatis multi-node tanpa pernah meminta password akun
                kamu.
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-rule pt-4">
            <span className="ink-tag ink-tag--in">Gratis</span>
            <span className="ink-tag ink-tag--out">Unofficial</span>
            <span className="ink-tag ink-tag--out">3-Tier Failover</span>
          </div>

          <div className="mt-6 flex gap-3">
            <DialogClose asChild>
              <Button asChild className="flex-1">
                <Link to="/aktivasi" onClick={dismiss}>
                  Mulai Aktivasi
                </Link>
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button type="button" variant="outline" onClick={dismiss}>
                Tutup
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
