import { parseContact } from "@/lib/contact";

export async function POST(request: Request) {
  const row = parseContact(await request.json().catch(() => null));
  if (!row) return Response.json({ error: "invalid" }, { status: 400 });

  const sheetUrl = process.env.CONTACT_SHEET_URL;
  if (!sheetUrl) {
    console.error("CONTACT_SHEET_URL is not set, so the contact message was not saved");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  try {
    const res = await fetch(sheetUrl, {
      method: "POST",
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(20_000),
    });
    // Apps Script answers 200 with an HTML page when the script fails, so trust only its JSON.
    const result = await res.json();
    if (result.ok !== true) throw new Error("The sheet did not confirm the message");
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact message was not saved:", error);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
