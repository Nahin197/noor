import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockGetSession, mockGetDb, mockGetSingleDuaWithCategory, mockGetUserAdhkarHistory } =
  vi.hoisted(() => ({
    mockGetSession: vi.fn(),
    mockGetDb: vi.fn(),
    mockGetSingleDuaWithCategory: vi.fn(),
    mockGetUserAdhkarHistory: vi.fn(),
  }));

vi.mock("@/lib/auth/session", () => ({
  getSession: mockGetSession,
}));

vi.mock("@/db", () => ({
  getDb: mockGetDb,
}));

vi.mock("@/db/queries", () => ({
  getSingleDuaWithCategory: mockGetSingleDuaWithCategory,
  getUserAdhkarHistory: mockGetUserAdhkarHistory,
}));

import { POST as createDuaPost } from "@/app/api/duas/route";
import { POST as createTasbihSessionPost } from "@/app/api/tasbih/sessions/route";
import {
  GET as adhkarGet,
  POST as adhkarPost,
} from "@/app/api/adhkar/route";
import {
  POST as pushSubscribePost,
  DELETE as pushSubscribeDelete,
} from "@/app/api/push/subscribe/route";
import { PATCH as prayerSettingsPatch } from "@/app/api/prayer-settings/route";
import {
  GET as packsGet,
  POST as packsPost,
} from "@/app/api/duas/packs/route";
import { GET as offlineSnapshotGet } from "@/app/api/offline/snapshot/route";

const TEST_USER = {
  userId: "11111111-1111-4111-8111-111111111111",
  email: "test@noor.app",
};

const TEST_CATEGORY_ID = "22222222-2222-4222-8222-222222222222";
const TEST_DUA_ID = "33333333-3333-4333-8333-333333333333";

function makeJsonRequest(
  url: string,
  method: string,
  body?: unknown
): Request {
  return new Request(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

describe("API Route Integration Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects unauthenticated requests with 401 across protected endpoints", async () => {
    mockGetSession.mockResolvedValue(null);

    const resDua = await createDuaPost(
      makeJsonRequest("http://localhost/api/duas", "POST", {})
    );
    const resTasbih = await createTasbihSessionPost(
      makeJsonRequest("http://localhost/api/tasbih/sessions", "POST", {})
    );
    const resAdhkar = await adhkarGet(
      new Request("http://localhost/api/adhkar?date=2026-11-28")
    );
    const resPush = await pushSubscribePost(
      makeJsonRequest("http://localhost/api/push/subscribe", "POST", {})
    );

    expect(resDua.status).toBe(401);
    expect(resTasbih.status).toBe(401);
    expect(resAdhkar.status).toBe(401);
    expect(resPush.status).toBe(401);
  });

  it("validates payloads with Zod and returns 400 for malformed dua creation", async () => {
    mockGetSession.mockResolvedValue(TEST_USER);

    const res = await createDuaPost(
      makeJsonRequest("http://localhost/api/duas", "POST", {
        title: "",
        arabic_text: "",
      })
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBeTruthy();
  });

  it("returns 404 when creating a dua inside a category not owned by the user", async () => {
    mockGetSession.mockResolvedValue(TEST_USER);
    mockGetDb.mockReturnValue({
      select: () => ({
        from: () => ({
          where: () => ({
            limit: async () => [],
          }),
        }),
      }),
    });

    const res = await createDuaPost(
      makeJsonRequest("http://localhost/api/duas", "POST", {
        title: "Dua for Peace",
        arabic_text: "اللَّهُمَّ أَنْتَ السَّلَامُ",
        bangla_pronunciation: "আল্লাহুম্মা আনতাস সালাম",
        bangla_meaning: "হে আল্লাহ, আপনি শান্তিময়।",
        category_id: TEST_CATEGORY_ID,
      })
    );

    expect(res.status).toBe(404);
  });

  it("creates a user-scoped dua and returns 201 with hydrated category", async () => {
    mockGetSession.mockResolvedValue(TEST_USER);
    const insertedValues: unknown[] = [];

    mockGetDb.mockReturnValue({
      select: () => ({
        from: () => ({
          where: () => ({
            limit: async () => [{ id: TEST_CATEGORY_ID }],
          }),
        }),
      }),
      insert: () => ({
        values: (vals: unknown) => {
          insertedValues.push(vals);
          return {
            returning: async () => [{ id: TEST_DUA_ID }],
          };
        },
      }),
    });

    mockGetSingleDuaWithCategory.mockResolvedValue({
      id: TEST_DUA_ID,
      title: "Dua for Guidance",
      user_id: TEST_USER.userId,
      category_id: TEST_CATEGORY_ID,
    });

    const res = await createDuaPost(
      makeJsonRequest("http://localhost/api/duas", "POST", {
        title: "Dua for Guidance",
        arabic_text: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        bangla_pronunciation: "ইহদিনাস সিরাতাল মুস্তাকীম",
        bangla_meaning: "আমাদেরকে সরল পথ প্রদর্শন করুন।",
        category_id: TEST_CATEGORY_ID,
        source_type: "Quran",
        tags: ["guidance"],
      })
    );

    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.dua.id).toBe(TEST_DUA_ID);
    expect(insertedValues[0]).toMatchObject({
      user_id: TEST_USER.userId,
      is_sample: false,
    });
  });

  it("persists completed Tasbih round scoped to authenticated user", async () => {
    mockGetSession.mockResolvedValue(TEST_USER);
    const savedRows: unknown[] = [];

    mockGetDb.mockReturnValue({
      insert: () => ({
        values: (vals: unknown) => {
          savedRows.push(vals);
          return {
            returning: async () => [
              { id: "44444444-4444-4444-8444-444444444444", ...(vals as object) },
            ],
          };
        },
      }),
    });

    const res = await createTasbihSessionPost(
      makeJsonRequest("http://localhost/api/tasbih/sessions", "POST", {
        dhikr_title: "SubhanAllah",
        arabic_text: "سُبْحَانَ اللَّهِ",
        target_count: 33,
        current_count: 33,
        is_completed: true,
        completed_at: "2026-11-28T00:00:00.000Z",
      })
    );

    expect(res.status).toBe(201);
    expect(savedRows[0]).toMatchObject({
      user_id: TEST_USER.userId,
      is_completed: true,
      current_count: 33,
    });
  });

  it("increments and completes Adhkar progress via POST /api/adhkar", async () => {
    mockGetSession.mockResolvedValue(TEST_USER);

    const recordAfterInsert = {
      id: "55555555-5555-4555-8555-555555555555",
      user_id: TEST_USER.userId,
      date_key: "2026-11-28",
      routine: "morning",
      item_key: "morning:ayat-al-kursi",
      current_count: 1,
      target_count: 1,
      completed_at: "2026-11-28T06:00:00.000Z",
      updated_at: "2026-11-28T06:00:00.000Z",
    };

    mockGetDb.mockReturnValue({
      select: () => ({
        from: () => ({
          where: () => {
            const rows = [recordAfterInsert];
            return Object.assign(Promise.resolve(rows), {
              limit: async () => [],
            });
          },
        }),
      }),
      insert: () => ({
        values: () => ({
          onConflictDoUpdate: () => ({
            returning: async () => [recordAfterInsert],
          }),
        }),
      }),
    });

    const res = await adhkarPost(
      makeJsonRequest("http://localhost/api/adhkar", "POST", {
        date_key: "2026-11-28",
        routine: "morning",
        item_key: "morning:ayat-al-kursi",
        action: "increment",
      })
    );

    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.record.current_count).toBe(1);
    expect(json.record.completed_at).toBeTruthy();
    expect(json.stats).toBeDefined();
  });

  it("stores and removes Web Push subscriptions", async () => {
    mockGetSession.mockResolvedValue(TEST_USER);

    mockGetDb.mockReturnValue({
      insert: () => ({
        values: () => ({
          onConflictDoUpdate: async () => undefined,
        }),
      }),
      delete: () => ({
        where: async () => undefined,
      }),
    });

    const subRes = await pushSubscribePost(
      makeJsonRequest("http://localhost/api/push/subscribe", "POST", {
        endpoint: "https://fcm.googleapis.com/fcm/send/example-token",
        keys: {
          p256dh: "BNcRdreALRFXTkOOUHK1EtK2wtaz5Ry4YfYCA_0QTpQtUbVlUls0VJXg7A8u-Ts1XbjhazAkj7I99e8QcYP7DkM",
          auth: "tBHItJI5svbpez7KI4CCXg",
        },
      })
    );
    expect(subRes.status).toBe(201);

    const delRes = await pushSubscribeDelete(
      makeJsonRequest("http://localhost/api/push/subscribe", "DELETE", {
        endpoint: "https://fcm.googleapis.com/fcm/send/example-token",
      })
    );
    expect(delRes.status).toBe(200);
  });

  it("validates prayer settings updates and returns 400 on out-of-range coordinates", async () => {
    mockGetSession.mockResolvedValue(TEST_USER);

    const badRes = await prayerSettingsPatch(
      makeJsonRequest("http://localhost/api/prayer-settings", "PATCH", {
        country: "Bangladesh",
        city: "Dhaka",
        latitude: 999,
        longitude: 90.4125,
        timezone: "Asia/Dhaka",
        calculation_method: 1,
        asr_madhhab: 1,
        high_latitude_method: 0,
        adjustments: {
          Fajr: 0,
          Sunrise: 0,
          Dhuhr: 0,
          Asr: 0,
          Maghrib: 0,
          Isha: 0,
        },
        clock_format: "12h",
        notifications_enabled: false,
        prayer_notifications: {
          Fajr: true,
          Dhuhr: true,
          Asr: true,
          Maghrib: true,
          Isha: true,
        },
        notification_lead_minutes: 10,
      })
    );
    expect(badRes.status).toBe(400);
  });

  it("protects starter packs and offline snapshot endpoints for unauthenticated callers and validates packId", async () => {
    mockGetSession.mockResolvedValue(null);
    const unauthPacks = await packsGet();
    const unauthSnap = await offlineSnapshotGet();
    expect(unauthPacks.status).toBe(401);
    expect(unauthSnap.status).toBe(401);

    mockGetSession.mockResolvedValue(TEST_USER);
    const badPackRes = await packsPost(
      makeJsonRequest("http://localhost/api/duas/packs", "POST", {
        packId: "unknown-pack",
      })
    );
    expect(badPackRes.status).toBe(400);
  });
});
