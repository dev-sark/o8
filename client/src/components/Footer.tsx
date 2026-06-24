import { RED, siteConfig } from "../config";

export default function Footer() {
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      style={{
        background: "#070707",
        padding: "clamp(56px,7vw,90px) clamp(20px,5vw,64px) 40px",
        borderTop: "1px solid #161616",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 40,
            paddingBottom: 48,
            borderBottom: "1px solid #161616",
          }}
        >
          <div style={{ flex: "1 1 320px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 46,
                  height: 46,
                  background: RED,
                  borderRadius: 12,
                  fontFamily: "'Anton'",
                  fontSize: 23,
                  color: "#fff",
                }}
              >
                O8
              </span>
              <span
                style={{
                  fontFamily: "'Anton'",
                  fontSize: 24,
                  letterSpacing: "1px",
                  color: "#fff",
                }}
              >
                MEDIA
              </span>
            </div>
            <p
              style={{
                maxWidth: 340,
                fontSize: 15,
                lineHeight: 1.7,
                color: "#85858a",
              }}
            >
              Digital services &amp; videography. Let's create magic and memories
              together.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: "clamp(36px,6vw,90px)",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "2px",
                  color: "#5a5a5e",
                  fontWeight: 600,
                  marginBottom: 16,
                }}
              >
                CONTACT
              </div>
              <a
                className="o8-footlink"
                href={contact.phoneHref}
                style={{
                  display: "block",
                  color: "#cfcfd2",
                  textDecoration: "none",
                  fontSize: 15,
                  marginBottom: 11,
                }}
              >
                ✆ {contact.phone}
              </a>
              <a
                className="o8-footlink"
                href={`mailto:${contact.email}`}
                style={{
                  display: "block",
                  color: "#cfcfd2",
                  textDecoration: "none",
                  fontSize: 15,
                }}
              >
                ✉ {contact.email}
              </a>
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "2px",
                  color: "#5a5a5e",
                  fontWeight: 600,
                  marginBottom: 16,
                }}
              >
                FOLLOW
              </div>
              {contact.socials.map((s, i) => (
                <a
                  key={s.label}
                  className="o8-footlink"
                  href={s.href}
                  style={{
                    display: "block",
                    color: "#cfcfd2",
                    textDecoration: "none",
                    fontSize: 15,
                    marginBottom: i < contact.socials.length - 1 ? 11 : 0,
                  }}
                >
                  ⧉ {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 14,
            paddingTop: 26,
          }}
        >
          <span style={{ fontSize: 13, color: "#55555a" }}>
            © {year} O8 Media. All rights reserved.
          </span>
          <span style={{ fontSize: 13, color: "#55555a" }}>
            Made with light, in Ghana.
          </span>
        </div>
      </div>
    </footer>
  );
}
