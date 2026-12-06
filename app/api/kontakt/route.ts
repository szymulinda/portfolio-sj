import { Resend } from "resend";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d\s()-]{7,20}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 3;

const hitsByIp = new Map<string, number[]>();

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hitsByIp.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hitsByIp.set(ip, recent);
    return true;
  }
  recent.push(now);
  hitsByIp.set(ip, recent);
  return false;
}

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Niepoprawne żądanie." }, { status: 400 });
  }

  if (asString(body.company)) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const ip = clientIp(request);
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Zbyt wiele zgłoszeń. Spróbuj za kilka minut." },
      { status: 429 }
    );
  }

  const formType = asString(body.formType);
  const name = asString(body.name);

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: "Podaj imię (2-100 znaków)." }, { status: 400 });
  }

  let subject = `Zapytanie ze strony: ${name}`;
  let textLines: string[] = [];
  let replyTo: string | undefined;

  if (formType === "budowlane") {
    const phone = asString(body.phone);
    const firmName = asString(body.firmName);
    const city = asString(body.city);
    const trade = asString(body.trade);
    const hasWebsite = asString(body.hasWebsite);
    const zrodloRaw = asString(body.zrodlo);
    const articleSlug = asString(body.slug);
    const consent = body.consent === true || body.consent === "true";

    const allowedZrodlo = new Set([
      "landing",
      "blog-srodek",
      "blog-koniec",
      "blog-lista",
    ]);
    const zrodlo = allowedZrodlo.has(zrodloRaw) ? zrodloRaw : "landing";

    if (!PHONE_PATTERN.test(phone)) {
      return NextResponse.json({ error: "Podaj poprawny numer telefonu." }, { status: 400 });
    }
    if (firmName.length > 120) {
      return NextResponse.json({ error: "Nazwa firmy jest za długa." }, { status: 400 });
    }
    if (city.length < 2 || city.length > 80) {
      return NextResponse.json({ error: "Podaj miasto." }, { status: 400 });
    }
    if (trade.length < 3 || trade.length > 2000) {
      return NextResponse.json(
        { error: "Opisz krótko, czym się zajmujesz." },
        { status: 400 }
      );
    }
    if (hasWebsite && hasWebsite.length > 40) {
      return NextResponse.json({ error: "Niepoprawna wartość hasWebsite." }, { status: 400 });
    }
    if (articleSlug.length > 120) {
      return NextResponse.json({ error: "Niepoprawny slug." }, { status: 400 });
    }
    if (!consent) {
      return NextResponse.json(
        { error: "Zaznacz zgodę na kontakt w celu odpowiedzi." },
        { status: 400 }
      );
    }

    const firmLabel = firmName || "bez nazwy firmy";
    const zrodloLabel =
      zrodlo === "landing"
        ? "landing (/strony-dla-firm-budowlanych)"
        : articleSlug
          ? `${zrodlo} · ${articleSlug}`
          : zrodlo;
    subject = `Budowlane - sprawdzenie Google: ${firmLabel}`;
    textLines = [
      `Imię: ${name}`,
      `Telefon: ${phone}`,
      `Firma: ${firmName || "-"}`,
      `Miasto: ${city}`,
      `Czym się zajmuje: ${trade}`,
      `Ma stronę: ${hasWebsite || "-"}`,
      `Źródło: ${zrodloLabel}`,
      `Czas: ${new Date().toISOString()}`,
    ];
  } else {
    const email = asString(body.email);
    const message = asString(body.message);

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return NextResponse.json({ error: "Podaj poprawny adres e-mail." }, { status: 400 });
    }
    if (message.length < 20 || message.length > 5000) {
      return NextResponse.json(
        { error: "Wiadomość musi mieć od 20 do 5000 znaków." },
        { status: 400 }
      );
    }

    replyTo = email;
    textLines = [
      `Imię: ${name}`,
      `E-mail: ${email}`,
      `Czas: ${new Date().toISOString()}`,
      "",
      message,
    ];
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.KONTAKT_EMAIL?.trim();
  if (!apiKey || !to) {
    return NextResponse.json({ error: "Wysyłka jest chwilowo niedostępna." }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  try {
    const result = await resend.emails.send({
      from: "Formularz <formularz@szymonjurkun.pl>",
      to,
      ...(replyTo ? { replyTo } : {}),
      subject,
      text: textLines.join("\n"),
    });

    if (result.error) {
      return NextResponse.json({ error: "Nie udało się wysłać wiadomości." }, { status: 500 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Nie udało się wysłać wiadomości." }, { status: 500 });
  }
}
