function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export interface PushSyncResult {
  supported: boolean;
  vapidConfigured: boolean;
  subscribed: boolean;
  reason?: string;
}

export async function registerNoorServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return null;
  }
  try {
    return await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  } catch {
    return null;
  }
}

export async function subscribeBrowserToPush(): Promise<PushSyncResult> {
  if (
    typeof window === "undefined" ||
    !("serviceWorker" in navigator) ||
    !("PushManager" in window)
  ) {
    return {
      supported: false,
      vapidConfigured: false,
      subscribed: false,
      reason: "Browser does not support Web Push.",
    };
  }

  const keyRes = await fetch("/api/push/vapid-key");
  const keyJson = (await keyRes.json().catch(() => ({}))) as {
    configured?: boolean;
    publicKey?: string | null;
  };

  const registration = await registerNoorServiceWorker();
  if (!registration) {
    return {
      supported: false,
      vapidConfigured: Boolean(keyJson.configured),
      subscribed: false,
      reason: "Service worker registration failed.",
    };
  }

  if (!keyJson.configured || !keyJson.publicKey) {
    return {
      supported: true,
      vapidConfigured: false,
      subscribed: false,
      reason: "Server VAPID keys are not configured yet.",
    };
  }

  const readyReg = await navigator.serviceWorker.ready;
  let subscription = await readyReg.pushManager.getSubscription();
  if (!subscription) {
    const appServerKey = urlBase64ToUint8Array(keyJson.publicKey);
    subscription = await readyReg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: appServerKey.buffer as ArrayBuffer,
    });
  }

  const json = subscription.toJSON();
  const res = await fetch("/api/push/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      endpoint: subscription.endpoint,
      keys: {
        p256dh: json.keys?.p256dh ?? "",
        auth: json.keys?.auth ?? "",
      },
    }),
  });

  if (!res.ok) {
    return {
      supported: true,
      vapidConfigured: true,
      subscribed: false,
      reason: "Could not save push subscription on server.",
    };
  }

  return {
    supported: true,
    vapidConfigured: true,
    subscribed: true,
  };
}

export async function unsubscribeBrowserFromPush(): Promise<void> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.getRegistration("/");
    const sub = await reg?.pushManager.getSubscription();
    if (sub) {
      await fetch("/api/push/subscribe", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint: sub.endpoint }),
      });
      await sub.unsubscribe();
    } else {
      await fetch("/api/push/subscribe", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
    }
  } catch {
    // Best-effort cleanup
  }
}
