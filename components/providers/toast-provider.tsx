"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast: "glass rounded-xl border border-border shadow-lg",
          title: "text-foreground font-medium",
          description: "text-muted-foreground",
        },
      }}
    />
  );
}
