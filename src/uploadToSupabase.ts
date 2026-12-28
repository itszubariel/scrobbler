export async function uploadToSupabase(
  buffer: Buffer,
  bucket: string,
  filename: string,
): Promise<string> {
  const supabaseUrl = process.env.SUPABASE_URL!;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY!;
  const uploadUrl = `${supabaseUrl}/storage/v1/object/${bucket}/${filename}`;

  try {
    console.log(`Uploading to ${bucket}/${filename}`);

    const res = await fetch(uploadUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "image/png",
        "x-upsert": "true",
      },
      body: buffer as unknown as BodyInit,
    });

    console.log(`Upload response status: ${res.status}`);

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error(
        `Supabase upload failed [${bucket}/${filename}]: ${res.status} ${text}`,
      );
    }

    return `${supabaseUrl}/storage/v1/object/public/${bucket}/${filename}`;
  } catch (error) {
    console.error(
      `Supabase upload error [${bucket}/${filename}]:`,
      error instanceof Error ? error.message : String(error),
    );
    return `${supabaseUrl}/storage/v1/object/public/${bucket}/${filename}`;
  }
}

const SWEEP_BUCKETS = [
  "bingo-cache",
  "chart-cache",
  "compat-cache",
  "discovery-cache",
  "milestone-cache",
  "personality-cache",
  "stats-cache",
  "taste-cache",
  "timeline-cache",
  "wk-cache",
  "wrapped-cache",
];

async function sweepBucket(
  supabaseUrl: string,
  serviceKey: string,
  bucket: string,
  cutoff: number,
  dryRun: boolean,
): Promise<number> {
  const headers = {
    Authorization: `Bearer ${serviceKey}`,
    "Content-Type": "application/json",
  };
  const expired: string[] = [];
  const pageSize = 1000;

  for (let offset = 0; ; offset += pageSize) {
    const res = await fetch(`${supabaseUrl}/storage/v1/object/list/${bucket}`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        prefix: "",
        limit: pageSize,
        offset,
        sortBy: { column: "created_at", order: "asc" },
      }),
    });
    if (!res.ok) return 0;
    const files = (await res.json()) as {
      name: string;
      id?: string | null;
      created_at?: string;
      updated_at?: string;
    }[];
    for (const file of files) {
      if (!file.id) continue;
      const stamps = [file.created_at, file.updated_at]
        .map((s) => (s ? Date.parse(s) : NaN))
        .filter(Number.isFinite);
      if (stamps.length && Math.max(...stamps) < cutoff) expired.push(file.name);
    }
    if (files.length < pageSize) break;
  }

  if (dryRun) return expired.length;

  for (let i = 0; i < expired.length; i += 100) {
    await fetch(`${supabaseUrl}/storage/v1/object/${bucket}`, {
      method: "DELETE",
      headers,
      body: JSON.stringify({ prefixes: expired.slice(i, i + 100) }),
    });
  }
  return expired.length;
}

export async function sweepStorage(dryRun = false): Promise<void> {
  const days = Number(process.env.STORAGE_RETENTION_DAYS);
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;
  if (!Number.isFinite(days) || days <= 0 || !supabaseUrl || !serviceKey) return;

  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  for (const bucket of SWEEP_BUCKETS) {
    try {
      const removed = await sweepBucket(
        supabaseUrl,
        serviceKey,
        bucket,
        cutoff,
        dryRun,
      );
      if (removed > 0) {
        console.log(
          `${dryRun ? "Would sweep" : "Swept"} ${removed} old file(s) from ${bucket}`,
        );
      }
    } catch (error) {
      console.error(`Storage sweep failed for ${bucket}:`, error);
    }
  }
}
