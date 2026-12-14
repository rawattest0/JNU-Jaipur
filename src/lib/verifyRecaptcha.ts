export async function verifyRecaptcha(
  token: string,
  expectedAction: string,
  minScore = 0.5
): Promise<boolean> {
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: process.env.RECAPTCHA_SECRET_KEY!,
        response: token,
      }),
      cache: "no-store",
    });
    const data = await res.json();

    return (
      data.success === true &&
      data.action === expectedAction &&
      typeof data.score === "number" &&
      data.score >= minScore
    );
  } catch {
    return false;
  }
}