import { useCallback, useEffect, useRef, useState } from "react";
import type { SlotEntry } from "../lib/media";
import { ADMIN_SLOTS, type AdminSlot } from "./slots";

const RED = "#EE1C25";
const TOKEN_KEY = "o8_admin_token";

type Slots = Record<string, SlotEntry>;

interface Reel {
  url: string;
  orientation: "Landscape" | "Portrait";
}

export default function Admin() {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY)
  );
  const [checking, setChecking] = useState<boolean>(!!token);
  const [cloudOk, setCloudOk] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }, []);

  // Validate an existing token on load.
  useEffect(() => {
    if (!token) return;
    let alive = true;
    fetch("/api/admin/session", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => {
        if (!alive) return;
        if (r.status === 401) {
          logout();
          return null;
        }
        return r.json();
      })
      .then((body) => {
        if (alive && body) setCloudOk(Boolean(body.cloudinary));
      })
      .catch(() => {})
      .finally(() => alive && setChecking(false));
    return () => {
      alive = false;
    };
  }, [token, logout]);

  if (token && checking) {
    return <Centered>Checking session…</Centered>;
  }

  if (!token) {
    return (
      <Login
        onSuccess={(t) => {
          localStorage.setItem(TOKEN_KEY, t);
          setToken(t);
          setChecking(false);
        }}
      />
    );
  }

  return <Dashboard token={token} cloudOk={cloudOk} onLogout={logout} />;
}

/* ------------------------------------------------------------------ */

function Login({ onSuccess }: { onSuccess: (token: string) => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Login failed");
      onSuccess(body.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Shell>
      <div style={{ maxWidth: 380, margin: "12vh auto 0", padding: "0 20px" }}>
        <Brand />
        <h1
          style={{
            fontFamily: "'Anton'",
            fontSize: 30,
            textTransform: "uppercase",
            margin: "26px 0 6px",
          }}
        >
          Owner Login
        </h1>
        <p style={{ color: "#9a9a9e", fontSize: 14, marginBottom: 24 }}>
          Enter your password to manage the site's photos and videos.
        </p>
        <form onSubmit={submit}>
          <input
            type="password"
            value={password}
            autoFocus
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
          {error && (
            <p style={{ color: RED, fontSize: 13, marginTop: 12 }}>{error}</p>
          )}
          <button type="submit" disabled={busy || !password} style={primaryBtn(busy)}>
            {busy ? "Signing in…" : "Sign In →"}
          </button>
        </form>
        <a href="/" style={{ color: "#6a6a6e", fontSize: 13, display: "inline-block", marginTop: 22, textDecoration: "none" }}>
          ← Back to site
        </a>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */

function Dashboard({
  token,
  cloudOk,
  onLogout,
}: {
  token: string;
  cloudOk: boolean;
  onLogout: () => void;
}) {
  const [slots, setSlots] = useState<Slots>({});
  const [reel, setReel] = useState<Reel>({ url: "", orientation: "Landscape" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/media")
      .then((r) => r.json())
      .then((c) => {
        setSlots(c.slots ?? {});
        if (c.reel) setReel(c.reel);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const authHeaders = { Authorization: `Bearer ${token}` };

  return (
    <Shell>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "28px 20px 80px" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 28,
          }}
        >
          <Brand />
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <a href="/" style={ghostBtn}>
              View site ↗
            </a>
            <button onClick={onLogout} style={ghostBtn}>
              Log out
            </button>
          </div>
        </header>

        <h1
          style={{
            fontFamily: "'Anton'",
            fontSize: "clamp(28px,5vw,46px)",
            textTransform: "uppercase",
          }}
        >
          Media Manager
        </h1>
        <p style={{ color: "#9a9a9e", fontSize: 14, margin: "8px 0 24px" }}>
          Upload a photo or video to any slot. Changes appear on the live site
          immediately.
        </p>

        {!cloudOk && (
          <Banner>
            ⚠ Cloudinary isn't configured on the server, so uploads will fail.
            Add your <code>CLOUDINARY_*</code> keys to <code>server/.env</code>.
          </Banner>
        )}

        {/* Showreel link */}
        <ReelEditor
          reel={reel}
          onSave={async (next) => {
            const res = await fetch("/api/admin/reel", {
              method: "PUT",
              headers: { ...authHeaders, "Content-Type": "application/json" },
              body: JSON.stringify(next),
            });
            if (res.ok) setReel((await res.json()) ?? { url: "", orientation: "Landscape" });
          }}
        />

        <h2 style={sectionTitle}>Image & Video Slots</h2>
        {loading ? (
          <p style={{ color: "#9a9a9e" }}>Loading…</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
              gap: 16,
            }}
          >
            {ADMIN_SLOTS.map((slot) => (
              <SlotCard
                key={slot.id}
                slot={slot}
                entry={slots[slot.id] ?? null}
                authHeaders={authHeaders}
                onChange={(entry) =>
                  setSlots((s) => {
                    const next = { ...s };
                    if (entry) next[slot.id] = entry;
                    else delete next[slot.id];
                    return next;
                  })
                }
              />
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */

function SlotCard({
  slot,
  entry,
  authHeaders,
  onChange,
}: {
  slot: AdminSlot;
  entry: SlotEntry | null;
  authHeaders: Record<string, string>;
  onChange: (entry: SlotEntry | null) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const upload = async (file: File) => {
    setError("");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(`/api/admin/media/${slot.id}`, {
        method: "POST",
        headers: authHeaders,
        body: fd,
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Upload failed");
      onChange(body);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const remove = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/media/${slot.id}`, {
        method: "DELETE",
        headers: authHeaders,
      });
      if (!res.ok) throw new Error("Remove failed");
      onChange(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Remove failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      style={{
        background: "#141414",
        border: "1px solid #222",
        borderRadius: 14,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          aspectRatio: "16/10",
          background: "#0d0d0d",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {entry ? (
          entry.type === "video" ? (
            <video
              src={entry.url}
              muted
              loop
              autoPlay
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <img
              src={entry.url}
              alt={slot.label}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )
        ) : (
          <span style={{ color: "#4a4a4e", fontSize: 12, letterSpacing: 1 }}>
            EMPTY
          </span>
        )}
        {entry && (
          <span
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 1,
              padding: "3px 8px",
              borderRadius: 100,
              background: "rgba(0,0,0,.6)",
              color: "#fff",
            }}
          >
            {entry.type.toUpperCase()}
          </span>
        )}
      </div>

      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{slot.label}</div>
        <div style={{ color: "#7a7a7e", fontSize: 12, marginBottom: 10 }}>
          {slot.hint}
        </div>
        {error && <div style={{ color: RED, fontSize: 12 }}>{error}</div>}

        <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
          <input
            ref={fileRef}
            type="file"
            accept="image/*,video/*"
            style={{ display: "none" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
            }}
          />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            style={{ ...smallBtn(busy), flex: 1, background: RED, borderColor: RED }}
          >
            {busy ? "Working…" : entry ? "Replace" : "Upload"}
          </button>
          {entry && (
            <button onClick={remove} disabled={busy} style={smallBtn(busy)}>
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function ReelEditor({
  reel,
  onSave,
}: {
  reel: Reel;
  onSave: (next: { url: string; orientation: string }) => Promise<void>;
}) {
  const [url, setUrl] = useState(reel.url);
  const [orientation, setOrientation] = useState(reel.orientation);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setUrl(reel.url);
    setOrientation(reel.orientation);
  }, [reel.url, reel.orientation]);

  const save = async () => {
    setBusy(true);
    setSaved(false);
    await onSave({ url, orientation });
    setBusy(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <section
      style={{
        background: "#141414",
        border: "1px solid #222",
        borderRadius: 14,
        padding: 18,
        marginBottom: 8,
      }}
    >
      <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>
        Showreel link
      </div>
      <div style={{ color: "#7a7a7e", fontSize: 12, marginBottom: 12 }}>
        Paste a YouTube, Vimeo, Google Drive, Instagram or direct video URL.
        Opens in the "Watch the Reel" lightbox. Leave blank to disable.
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <input
          value={url}
          placeholder="https://…"
          onChange={(e) => setUrl(e.target.value)}
          style={{ ...inputStyle, flex: "1 1 320px", marginTop: 0 }}
        />
        <select
          value={orientation}
          onChange={(e) => setOrientation(e.target.value as Reel["orientation"])}
          style={{ ...inputStyle, flex: "0 0 150px", marginTop: 0, appearance: "none" }}
        >
          <option value="Landscape">Landscape</option>
          <option value="Portrait">Portrait</option>
        </select>
        <button onClick={save} disabled={busy} style={{ ...smallBtn(busy), background: RED, borderColor: RED, padding: "0 22px" }}>
          {busy ? "Saving…" : saved ? "Saved ✓" : "Save"}
        </button>
      </div>
    </section>
  );
}

/* ---- small presentational helpers ---- */

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0B0B0B",
        color: "#fff",
        fontFamily: "'Space Grotesk',system-ui,sans-serif",
      }}
    >
      {children}
    </div>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <Shell>
      <div style={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", color: "#9a9a9e" }}>
        {children}
      </div>
    </Shell>
  );
}

function Brand() {
  return (
    <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff" }}>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 40,
          height: 40,
          background: RED,
          borderRadius: 10,
          fontFamily: "'Anton'",
          fontSize: 20,
        }}
      >
        O8
      </span>
      <span style={{ fontFamily: "'Anton'", fontSize: 20, letterSpacing: 1 }}>
        MEDIA
      </span>
    </a>
  );
}

function Banner({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "rgba(238,28,37,.1)",
        border: "1px solid rgba(238,28,37,.4)",
        color: "#ffb3b6",
        borderRadius: 12,
        padding: "12px 16px",
        fontSize: 13,
        marginBottom: 20,
      }}
    >
      {children}
    </div>
  );
}

const sectionTitle: React.CSSProperties = {
  fontFamily: "'Anton'",
  fontSize: 22,
  textTransform: "uppercase",
  margin: "30px 0 14px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "#161616",
  border: "1px solid #2a2a2a",
  borderRadius: 10,
  padding: "13px 15px",
  color: "#fff",
  fontFamily: "'Space Grotesk'",
  fontSize: 15,
  outline: "none",
  marginTop: 14,
};

function primaryBtn(busy: boolean): React.CSSProperties {
  return {
    width: "100%",
    marginTop: 18,
    padding: 14,
    background: RED,
    border: "none",
    borderRadius: 10,
    color: "#fff",
    fontFamily: "'Anton'",
    fontSize: 16,
    letterSpacing: 1,
    textTransform: "uppercase",
    cursor: busy ? "wait" : "pointer",
    opacity: busy ? 0.7 : 1,
  };
}

function smallBtn(busy: boolean): React.CSSProperties {
  return {
    height: 38,
    padding: "0 14px",
    background: "transparent",
    border: "1px solid #333",
    borderRadius: 8,
    color: "#fff",
    fontFamily: "'Space Grotesk'",
    fontWeight: 600,
    fontSize: 13,
    cursor: busy ? "wait" : "pointer",
    opacity: busy ? 0.6 : 1,
  };
}

const ghostBtn: React.CSSProperties = {
  height: 38,
  display: "inline-flex",
  alignItems: "center",
  padding: "0 16px",
  background: "transparent",
  border: "1px solid #333",
  borderRadius: 100,
  color: "#fff",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: 13,
  cursor: "pointer",
  fontFamily: "'Space Grotesk'",
};
