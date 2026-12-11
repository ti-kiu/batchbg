"use client";

type SiteEventProps = Record<string, unknown>;

declare global {
  interface Window {
    clarity?: {
      (command: "event", name: string): void;
      (command: "set", key: string, value: string): void;
    };
  }
}

function eventId(): string {
  const bytes = new Uint8Array(8);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let hex = "";
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return `evt_${hex}`;
}

export type SiteEventName =
  | "page_view"
  | "task_start"
  | "task_complete"
  | "task_error"
  | "export";

const TASK_EVENTS = new Set<SiteEventName>(["task_start", "task_complete", "task_error"]);
let pageAttemptId = "";
let taskStartCount = 0;

function withTaskAttempt(name: string, props: SiteEventProps): SiteEventProps {
  if (!TASK_EVENTS.has(name as SiteEventName)) return props;
  if (!pageAttemptId) pageAttemptId = eventId().slice(4);
  const next: SiteEventProps = { attempt_id: pageAttemptId, ...props };
  if (name === "task_start") {
    if (taskStartCount > 0 && next.retry === undefined) next.retry = true;
    taskStartCount += 1;
  }
  return next;
}

export function recordSiteEvent(name: SiteEventName, props: SiteEventProps = {}): void {
  if (typeof window === "undefined") return;
  const eventProps = withTaskAttempt(name, props);

  try {
    const body = JSON.stringify({
      id: eventId(),
      name,
      path: window.location.pathname,
      props: eventProps,
      occurred_at: new Date().toISOString(),
    });
    const url = "/api/_site/events";
    let posted = false;
    try {
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        posted = navigator.sendBeacon(url, new Blob([body], { type: "application/json" }));
      }
    } catch {
      posted = false;
    }
    if (!posted && typeof fetch === "function") {
      void fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).then((response) => {
        void response.body?.cancel();
      }).catch(() => undefined);
    }
  } catch {
    // Measurement must not break the page.
  }

  try {
    window.clarity?.("event", name);
    window.clarity?.("set", "funnel_step", name);
  } catch {
    // Clarity is optional.
  }
}
