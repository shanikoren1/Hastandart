const FORMSPREE_URL = "https://formspree.io/f/mkokewkq";

export async function POST(request: Request) {
  try {
    const { email, fear, automation, parenting } = await request.json();

    if (!email || !fear || !automation || !parenting) {
      return Response.json({ error: "All fields are required." }, { status: 400 });
    }

    const res = await fetch(FORMSPREE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        email,
        _replyto: email,
        "Fear of AI": fear,
        "Automation Time": automation,
        "Parenting Concern": parenting,
      }),
    });

    if (!res.ok) {
      return Response.json({ error: "Failed to send. Please try again." }, { status: 500 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Survey error:", err);
    return Response.json({ error: "Failed to send. Please try again." }, { status: 500 });
  }
}
