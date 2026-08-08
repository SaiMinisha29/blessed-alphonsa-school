import { saveEnquiry, type EnquiryPayload } from "../../../lib/server/enquiries";

export async function POST(request: Request) {
  try {
    const body = await request.json() as EnquiryPayload;
    const reference = await saveEnquiry(body);
    return Response.json({ ok: true, reference });
  } catch (error) {
    const message = error instanceof Error ? error.message : "We could not process that request.";
    const status = message.includes("required fields") ? 400 : 500;
    return Response.json({ error: message }, { status });
  }
}
