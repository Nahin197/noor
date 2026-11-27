import { sendNotification } from "web-push";

export interface WebPushPayload {
  title: string;
  body: string;
  url?: string;
  tag?: string;
}

export function getVapidConfig(): {
  configured: boolean;
  publicKey: string | null;
  privateKey: string | null;
  subject: string;
} {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY?.trim() || null;
  const privateKey = process.env.VAPID_PRIVATE_KEY?.trim() || null;
  const subject =
    process.env.VAPID_SUBJECT?.trim() || "mailto:admin@noor.app";

  return {
    configured: Boolean(publicKey && privateKey),
    publicKey,
    privateKey,
    subject,
  };
}

export async function sendWebPushNotification(
  subscription: {
    endpoint: string;
    p256dh: string;
    auth: string;
  },
  payload: WebPushPayload
): Promise<{ ok: boolean; expired: boolean; error?: string }> {
  const vapid = getVapidConfig();
  if (!vapid.configured || !vapid.publicKey || !vapid.privateKey) {
    return {
      ok: false,
      expired: false,
      error: "VAPID keys are not configured on the server.",
    };
  }

  try {
    await sendNotification(
      {
        endpoint: subscription.endpoint,
        keys: {
          p256dh: subscription.p256dh,
          auth: subscription.auth,
        },
      },
      JSON.stringify({
        title: payload.title,
        body: payload.body,
        url: payload.url ?? "/dashboard",
        tag: payload.tag ?? "noor-reminder",
      }),
      {
        TTL: 300,
        vapidDetails: {
          subject: vapid.subject,
          publicKey: vapid.publicKey,
          privateKey: vapid.privateKey,
        },
      }
    );
    return { ok: true, expired: false };
  } catch (err: unknown) {
    const statusCode =
      typeof err === "object" && err !== null && "statusCode" in err
        ? Number((err as { statusCode?: number }).statusCode)
        : 0;
    const message = err instanceof Error ? err.message : "Push failed";
    return {
      ok: false,
      expired: statusCode === 404 || statusCode === 410,
      error: message,
    };
  }
}
