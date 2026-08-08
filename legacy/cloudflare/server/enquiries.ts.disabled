const allowedTypes = new Set(["admission", "career", "alumni", "certificate", "contact"]);

export type EnquiryPayload = Record<string, unknown> & {
  type?: string;
  name?: string;
  phone?: string;
  email?: string;
  consent?: string;
};

export function validateEnquiry(body: EnquiryPayload) {
  if (!body.type || !allowedTypes.has(body.type) || !body.name || !body.consent) {
    throw new Error("Please complete the required fields and consent.");
  }
}

export function normaliseEnquiry(body: EnquiryPayload) {
  const type = body.type as string;
  return {
    type,
    name: String(body.name).slice(0, 120),
    phone: String(body.phone || "").replace(/[^0-9+ ()-]/g, "").slice(0, 30),
    email: String(body.email || "").slice(0, 160),
    reference: `BA-${type.slice(0, 3).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
    payload: JSON.stringify(body).slice(0, 10_000),
  };
}

export async function saveEnquiry(body: EnquiryPayload) {
  validateEnquiry(body);
  const data = normaliseEnquiry(body);
  const runtime: any = await import(/* @vite-ignore */ "cloudflare:workers");
  const db = runtime.env?.DB;
  if (!db) throw new Error("The school database is not configured yet.");

  await db.prepare("CREATE TABLE IF NOT EXISTS enquiries (id INTEGER PRIMARY KEY AUTOINCREMENT, reference TEXT UNIQUE NOT NULL, type TEXT NOT NULL, name TEXT NOT NULL, phone TEXT, email TEXT, payload TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)").run();
  await db.prepare("CREATE INDEX IF NOT EXISTS enquiries_type_status_idx ON enquiries(type,status)").run();
  await db.prepare("INSERT INTO enquiries(reference,type,name,phone,email,payload) VALUES(?,?,?,?,?,?)")
    .bind(data.reference, data.type, data.name, data.phone, data.email, data.payload).run();

  return data.reference;
}
