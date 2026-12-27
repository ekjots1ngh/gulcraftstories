"use client";

import { useEffect } from "react";

/** On the thank-you page: tells the site to show the piece as sold now. */
export function MarkSold({ sessionId }: { sessionId: string }) {
  useEffect(() => {
    void fetch("/api/sold", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sessionId }),
    }).catch(() => {});
  }, [sessionId]);
  return null;
}
