import { useState } from "react";
import { RED, siteConfig } from "../config";
import { serviceOptions } from "../data/content";
import { MOBILE_QUERY, useMediaQuery } from "../lib/useMediaQuery";
import SectionEyebrow from "./SectionEyebrow";

type Errors = Partial<Record<"name" | "phone" | "service", boolean>>;

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 11,
  letterSpacing: "1.5px",
  fontWeight: 600,
  color: "#85858a",
  marginBottom: 8,
};

const fieldBase: React.CSSProperties = {
  width: "100%",
  background: "#161616",
  borderRadius: 11,
  padding: "14px 16px",
  color: "#fff",
  fontFamily: "'Space Grotesk'",
  fontSize: 15,
  outline: "none",
};

export default function Booking() {
  const { contact } = siteConfig;
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [serverError, setServerError] = useState("");

  const border = (k: keyof Errors) => (errors[k] ? RED : "#242424");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const nextErrors: Errors = {};
    if (!data.name?.trim()) nextErrors.name = true;
    if (!data.phone?.trim()) nextErrors.phone = true;
    if (!data.service) nextErrors.service = true;
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});

    try {
      setSubmitting(true);
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Request failed");
      }
      setSubmittedName(data.name.trim().split(" ")[0] || "there");
      setSubmitted(true);
      try {
        const book = document.getElementById("book");
        if (book)
          window.scrollTo({ top: book.offsetTop - 60, behavior: "smooth" });
      } catch {
        /* noop */
      }
    } catch {
      // Network/backend unavailable (e.g. static preview) — give a real way to reach out.
      setServerError(
        `Couldn't submit online just now — please call ${contact.phone} or email ${contact.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="book"
      style={{
        position: "relative",
        background: "linear-gradient(180deg,#141414,#0B0B0B)",
        padding: "clamp(70px,9vw,120px) clamp(20px,5vw,64px)",
        borderTop: "1px solid #1c1c1c",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -60,
          right: -40,
          width: 240,
          height: 240,
          backgroundImage:
            "radial-gradient(rgba(238,28,37,.4) 1.6px,transparent 1.7px)",
          backgroundSize: "16px 16px",
          opacity: 0.5,
        }}
      />
      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexWrap: "wrap",
          gap: "clamp(34px,5vw,64px)",
        }}
      >
        {/* left intro */}
        <div style={{ flex: "1 1 300px", minWidth: 280 }}>
          <SectionEyebrow label="REQUEST A SHOOT" />
          <h2
            style={{
              fontFamily: "'Anton'",
              fontSize: "clamp(40px,5.6vw,82px)",
              lineHeight: 0.9,
              textTransform: "uppercase",
              color: "#fff",
            }}
          >
            Let's Book
            <br />
            Your <span style={{ color: RED }}>Date</span>
          </h2>
          <p
            style={{
              marginTop: 22,
              maxWidth: 360,
              fontSize: 15,
              lineHeight: 1.7,
              color: "#9a9a9e",
            }}
          >
            Tell us about your project and we'll get back within 24 hours with
            availability and a quote.
          </p>
          <div
            style={{
              marginTop: 34,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <a
              className="o8-contactlink"
              href={contact.phoneHref}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                color: "#fff",
                textDecoration: "none",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  background: RED,
                  color: "#fff",
                  fontSize: 16,
                }}
              >
                ✆
              </span>
              <span style={{ fontWeight: 600 }}>{contact.phone}</span>
            </a>
            <a
              className="o8-contactlink"
              href={`mailto:${contact.email}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                color: "#fff",
                textDecoration: "none",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  background: RED,
                  color: "#fff",
                  fontSize: 15,
                }}
              >
                ✉
              </span>
              <span style={{ fontWeight: 600 }}>{contact.email}</span>
            </a>
          </div>
        </div>

        {/* right form / success */}
        <div
          style={{
            flex: "1 1 420px",
            minWidth: 300,
            background: "#0E0E0E",
            border: "1px solid #202020",
            borderRadius: 22,
            padding: "clamp(26px,3.5vw,40px)",
          }}
        >
          {submitted ? (
            <div
              style={{
                textAlign: "center",
                padding: "30px 10px",
                animation: "o8fade .5s ease both",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: RED,
                  margin: "0 auto 22px",
                  fontSize: 34,
                  color: "#fff",
                }}
              >
                ✓
              </div>
              <h3
                style={{
                  fontFamily: "'Anton'",
                  fontSize: 30,
                  textTransform: "uppercase",
                  color: "#fff",
                  marginBottom: 10,
                }}
              >
                Request Sent!
              </h3>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "#9a9a9e",
                  maxWidth: 300,
                  margin: "0 auto 26px",
                }}
              >
                Thanks {submittedName} — we'll reach out within 24 hours to lock
                in your date.
              </p>
              <button
                className="o8-reset"
                onClick={() => setSubmitted(false)}
                style={{
                  cursor: "pointer",
                  background: "transparent",
                  border: "1.5px solid #333",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 14,
                  padding: "13px 26px",
                  borderRadius: 100,
                  fontFamily: "'Space Grotesk'",
                }}
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                  gap: 16,
                }}
              >
                <div style={{ gridColumn: "span 2" }}>
                  <label style={labelStyle}>FULL NAME *</label>
                  <input
                    className="o8-field"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    style={{ ...fieldBase, border: `1px solid ${border("name")}` }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>PHONE *</label>
                  <input
                    className="o8-field"
                    name="phone"
                    type="tel"
                    placeholder="054 ..."
                    style={{ ...fieldBase, border: `1px solid ${border("phone")}` }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>EMAIL</label>
                  <input
                    className="o8-field"
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                    style={{ ...fieldBase, border: "1px solid #242424" }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>SERVICE *</label>
                  <select
                    className="o8-field"
                    name="service"
                    defaultValue=""
                    style={{
                      ...fieldBase,
                      border: `1px solid ${border("service")}`,
                      appearance: "none",
                    }}
                  >
                    <option value="" style={{ background: "#161616" }}>
                      Choose a service
                    </option>
                    {serviceOptions.map((o) => (
                      <option
                        key={o.value}
                        value={o.value}
                        style={{ background: "#161616" }}
                      >
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>EVENT DATE</label>
                  <input
                    className="o8-field"
                    name="date"
                    type="date"
                    style={{
                      ...fieldBase,
                      padding: "13px 16px",
                      border: "1px solid #242424",
                      colorScheme: "dark",
                    }}
                  />
                </div>
                <div style={{ gridColumn: "span 2" }}>
                  <label style={labelStyle}>LOCATION</label>
                  <input
                    className="o8-field"
                    name="location"
                    type="text"
                    placeholder="City / venue"
                    style={{ ...fieldBase, border: "1px solid #242424" }}
                  />
                </div>
                <div style={{ gridColumn: "span 2" }}>
                  <label style={labelStyle}>TELL US ABOUT IT</label>
                  <textarea
                    className="o8-field"
                    name="message"
                    rows={3}
                    placeholder="A few details about your occasion..."
                    style={{
                      ...fieldBase,
                      border: "1px solid #242424",
                      resize: "vertical",
                    }}
                  />
                </div>
              </div>

              {Object.keys(errors).length > 0 && (
                <p
                  style={{
                    marginTop: 14,
                    fontSize: 13,
                    color: RED,
                    fontWeight: 500,
                  }}
                >
                  Please fill in your name, phone and service.
                </p>
              )}
              {serverError && (
                <p
                  style={{
                    marginTop: 14,
                    fontSize: 13,
                    color: RED,
                    fontWeight: 500,
                  }}
                >
                  {serverError}
                </p>
              )}

              <button
                className="o8-btn-accent"
                type="submit"
                disabled={submitting}
                style={{
                  marginTop: 22,
                  width: "100%",
                  cursor: submitting ? "wait" : "pointer",
                  background: RED,
                  border: "none",
                  color: "#fff",
                  fontFamily: "'Anton'",
                  fontSize: 18,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  padding: 17,
                  borderRadius: 12,
                  boxShadow: "0 12px 28px rgba(238,28,37,.35)",
                  opacity: submitting ? 0.7 : 1,
                }}
              >
                {submitting ? "Sending…" : "Send My Request →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
