import React, { useState, useEffect, useRef } from "react";

// ─── MOCK DATA (reemplazar con Google Sheets API) ─────────────────────────────
const COORDINADORES = [
  { cedula: "12345678", nombre: "Carlos Medina", rol: "coordinador", email: "carlos@servigecom.com" },
  { cedula: "87654321", nombre: "Paola Ríos", rol: "coordinador", email: "paola@servigecom.com" },
  { cedula: "99999999", nombre: "Admin General", rol: "administrador", email: "admin@servigecom.com" },
];

const CONJUNTOS = [
  { id: "C01", nombre: "Conjunto Rosal del Norte", direccion: "Cra 15 #45-30" },
  { id: "C02", nombre: "Torres del Parque", direccion: "Av 68 #23-10" },
  { id: "C03", nombre: "Residencias El Bosque", direccion: "Cll 80 #11-50" },
  { id: "C04", nombre: "Portal de la Colina", direccion: "Tr 9 #100-20" },
];

const OPERARIOS = [
  { id: "OP01", nombre: "Jhon Pérez", documento: "11223344", conjunto: "C01" },
  { id: "OP02", nombre: "María López", documento: "55667788", conjunto: "C02" },
  { id: "OP03", nombre: "Andrés García", documento: "99001122", conjunto: "C01" },
  { id: "OP04", nombre: "Lucía Torres", documento: "33445566", conjunto: "C03" },
];

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = ({ path, size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>
);

const icons = {
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  map: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  camera: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
  check: "M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4L12 14.01l-3-3",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9",
  back: "M19 12H5 M12 19l-7-7 7-7",
  clock: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6v6l4 2",
  building: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  plus: "M12 5v14 M5 12h14",
  trash: "M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6 M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
  search: "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
};

// ─── STYLES ───────────────────────────────────────────────────────────────────
const style = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800&family=Barlow:wght@400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0f1117;
    --surface: #1a1d27;
    --surface2: #222636;
    --border: #2d3147;
    --accent: #f5a623;
    --accent2: #e8890a;
    --danger: #e05c5c;
    --success: #4caf7d;
    --text: #e8eaf0;
    --text2: #8b90a7;
    --text3: #5c6080;
    --font-display: 'Barlow Condensed', sans-serif;
    --font-body: 'Barlow', sans-serif;
    --radius: 10px;
    --shadow: 0 4px 24px rgba(0,0,0,0.4);
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-body); min-height: 100vh; }

  .app { max-width: 430px; margin: 0 auto; min-height: 100vh; display: flex; flex-direction: column; position: relative; overflow: hidden; }

  /* LOGIN */
  .login-screen {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 24px;
    background: linear-gradient(160deg, #0f1117 0%, #1a1d27 60%, #0f1117 100%);
    position: relative;
    overflow: hidden;
  }

  .login-screen::before {
    content: '';
    position: absolute;
    top: -80px; right: -80px;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .login-screen::after {
    content: '';
    position: absolute;
    bottom: -60px; left: -60px;
    width: 250px; height: 250px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(245,166,35,0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .brand {
    text-align: center;
    margin-bottom: 48px;
  }

  .brand-logo {
    width: 72px; height: 72px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 18px;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px;
    font-family: var(--font-display);
    font-size: 28px; font-weight: 800;
    color: #0f1117;
    letter-spacing: -1px;
    box-shadow: 0 8px 32px rgba(245,166,35,0.3);
  }

  .brand-name {
    font-family: var(--font-display);
    font-size: 32px; font-weight: 800;
    letter-spacing: 2px;
    color: var(--text);
    text-transform: uppercase;
  }

  .brand-sub {
    font-size: 12px;
    color: var(--text3);
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-top: 4px;
  }

  .login-card {
    width: 100%;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 32px 24px;
    box-shadow: var(--shadow);
  }

  .login-title {
    font-family: var(--font-display);
    font-size: 22px; font-weight: 700;
    margin-bottom: 6px;
    color: var(--text);
  }

  .login-hint { font-size: 13px; color: var(--text2); margin-bottom: 28px; }

  .field { margin-bottom: 20px; }

  .field label {
    display: block;
    font-size: 11px; font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--text3);
    margin-bottom: 8px;
  }

  .field input, .field select, .field textarea {
    width: 100%;
    background: var(--bg);
    border: 1.5px solid var(--border);
    border-radius: var(--radius);
    padding: 14px 16px;
    font-size: 16px;
    font-family: var(--font-body);
    color: var(--text);
    outline: none;
    transition: border-color 0.2s;
    -webkit-appearance: none;
  }

  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: var(--accent);
  }

  .field textarea { min-height: 100px; resize: vertical; }

  .btn {
    width: 100%;
    padding: 16px;
    border: none;
    border-radius: var(--radius);
    font-family: var(--font-display);
    font-size: 18px; font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }

  .btn-primary {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: #0f1117;
    box-shadow: 0 4px 16px rgba(245,166,35,0.25);
  }

  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(245,166,35,0.35); }
  .btn-primary:active { transform: translateY(0); }

  .btn-secondary {
    background: var(--surface2);
    color: var(--text);
    border: 1px solid var(--border);
  }

  .btn-danger {
    background: rgba(224,92,92,0.15);
    color: var(--danger);
    border: 1px solid rgba(224,92,92,0.3);
  }

  .btn-sm {
    width: auto;
    padding: 10px 18px;
    font-size: 14px;
  }

  .error-msg {
    background: rgba(224,92,92,0.1);
    border: 1px solid rgba(224,92,92,0.3);
    color: var(--danger);
    border-radius: var(--radius);
    padding: 12px 16px;
    font-size: 13px;
    margin-bottom: 16px;
  }

  /* HEADER */
  .header {
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 16px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky; top: 0; z-index: 10;
  }

  .header-left { display: flex; align-items: center; gap: 12px; }

  .header-brand {
    font-family: var(--font-display);
    font-size: 20px; font-weight: 800;
    letter-spacing: 1px;
    color: var(--accent);
  }

  .header-user {
    font-size: 12px;
    color: var(--text2);
  }

  .header-user strong { color: var(--text); font-size: 13px; display: block; }

  .icon-btn {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 8px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    color: var(--text2);
    transition: all 0.2s;
  }

  .icon-btn:hover { color: var(--text); border-color: var(--accent); }

  /* DASHBOARD */
  .screen { flex: 1; padding: 20px; overflow-y: auto; padding-bottom: 32px; }

  .greeting {
    margin-bottom: 24px;
  }

  .greeting-sub { font-size: 12px; color: var(--text3); letter-spacing: 2px; text-transform: uppercase; }
  .greeting-name {
    font-family: var(--font-display);
    font-size: 28px; font-weight: 700;
    color: var(--text);
    line-height: 1.1;
  }

  .date-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 6px 14px;
    font-size: 12px;
    color: var(--text2);
    margin-top: 10px;
  }

  .section-title {
    font-family: var(--font-display);
    font-size: 13px; font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--text3);
    margin-bottom: 12px;
    margin-top: 24px;
  }

  .action-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .action-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 20px 16px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    flex-direction: column;
    gap: 12px;
    text-align: left;
  }

  .action-card:hover {
    border-color: var(--accent);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.3);
  }

  .action-card:active { transform: translateY(0); }

  .action-card.wide {
    grid-column: span 2;
    flex-direction: row;
    align-items: center;
  }

  .action-icon {
    width: 44px; height: 44px;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .action-icon.orange { background: rgba(245,166,35,0.15); color: var(--accent); }
  .action-icon.red { background: rgba(224,92,92,0.15); color: var(--danger); }
  .action-icon.green { background: rgba(76,175,125,0.15); color: var(--success); }
  .action-icon.blue { background: rgba(100,149,237,0.15); color: #6495ed; }

  .action-label {
    font-family: var(--font-display);
    font-size: 16px; font-weight: 700;
    color: var(--text);
    line-height: 1.2;
  }

  .action-desc { font-size: 11px; color: var(--text3); margin-top: 2px; }

  /* STATS */
  .stats-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
    margin-bottom: 4px;
  }

  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px 12px;
    text-align: center;
  }

  .stat-num {
    font-family: var(--font-display);
    font-size: 28px; font-weight: 800;
    color: var(--accent);
    line-height: 1;
  }

  .stat-lbl { font-size: 10px; color: var(--text3); letter-spacing: 1px; text-transform: uppercase; margin-top: 4px; }

  /* FORM SCREEN */
  .screen-header {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 24px;
  }

  .screen-title {
    font-family: var(--font-display);
    font-size: 26px; font-weight: 800;
    color: var(--text);
    line-height: 1;
  }

  .screen-subtitle { font-size: 12px; color: var(--text3); margin-top: 2px; }

  /* GPS CARD */
  .gps-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .gps-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    background: var(--success);
    box-shadow: 0 0 0 3px rgba(76,175,125,0.2);
    flex-shrink: 0;
  }

  .gps-dot.loading {
    background: var(--accent);
    box-shadow: 0 0 0 3px rgba(245,166,35,0.2);
    animation: pulse 1.2s infinite;
  }

  .gps-dot.error { background: var(--danger); box-shadow: 0 0 0 3px rgba(224,92,92,0.2); }

  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }

  .gps-info { flex: 1; }
  .gps-label { font-size: 11px; color: var(--text3); letter-spacing: 1px; text-transform: uppercase; }
  .gps-coords { font-size: 13px; color: var(--text); font-weight: 500; margin-top: 2px; font-family: monospace; }

  /* PHOTO SECTION */
  .photo-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 12px;
  }

  .photo-thumb {
    aspect-ratio: 1;
    border-radius: 8px;
    object-fit: cover;
    position: relative;
  }

  .photo-thumb-wrap {
    position: relative;
    aspect-ratio: 1;
  }

  .photo-thumb-wrap img {
    width: 100%; height: 100%;
    object-fit: cover;
    border-radius: 8px;
  }

  .photo-remove {
    position: absolute;
    top: 4px; right: 4px;
    background: rgba(0,0,0,0.7);
    border: none;
    border-radius: 50%;
    width: 24px; height: 24px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    color: white;
  }

  .photo-add-btn {
    aspect-ratio: 1;
    border-radius: 8px;
    border: 2px dashed var(--border);
    background: var(--surface);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    cursor: pointer;
    color: var(--text3);
    font-size: 11px;
    transition: all 0.2s;
    font-family: var(--font-body);
  }

  .photo-add-btn:hover { border-color: var(--accent); color: var(--accent); }

  .hidden-input { display: none; }

  /* OPERARIO SEARCH */
  .operario-result {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
  }

  .operario-item {
    padding: 14px 16px;
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
    border-bottom: 1px solid var(--border);
    transition: background 0.15s;
  }

  .operario-item:last-child { border-bottom: none; }
  .operario-item:hover { background: var(--surface2); }
  .operario-item.selected { background: rgba(245,166,35,0.08); border-color: var(--accent); }

  .operario-avatar {
    width: 40px; height: 40px;
    border-radius: 10px;
    background: var(--surface2);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-display);
    font-size: 16px; font-weight: 700;
    color: var(--accent);
    flex-shrink: 0;
  }

  .operario-name { font-weight: 600; font-size: 14px; color: var(--text); }
  .operario-doc { font-size: 12px; color: var(--text3); margin-top: 2px; }

  /* SUCCESS SCREEN */
  .success-screen {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 24px;
    text-align: center;
  }

  .success-icon {
    width: 80px; height: 80px;
    border-radius: 50%;
    background: rgba(76,175,125,0.15);
    border: 2px solid var(--success);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 24px;
    color: var(--success);
  }

  .success-title {
    font-family: var(--font-display);
    font-size: 32px; font-weight: 800;
    color: var(--text);
    margin-bottom: 8px;
  }

  .success-msg { color: var(--text2); font-size: 14px; line-height: 1.6; margin-bottom: 32px; }

  /* DIVIDER */
  .divider { height: 1px; background: var(--border); margin: 20px 0; }

  /* CHIP */
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 4px 12px;
    font-size: 12px;
    color: var(--text2);
  }

  .chip.orange { background: rgba(245,166,35,0.1); border-color: rgba(245,166,35,0.3); color: var(--accent); }

  /* SPINNER */
  .spinner {
    width: 20px; height: 20px;
    border: 2px solid rgba(15,17,23,0.3);
    border-top-color: #0f1117;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    flex-shrink: 0;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  select option { background: #1a1d27; color: #e8eaf0; }

  .mt-8 { margin-top: 8px; }
  .mt-16 { margin-top: 16px; }
  .mt-24 { margin-top: 24px; }
  .gap-8 { gap: 8px; }
  .flex { display: flex; }
  .flex-col { flex-direction: column; }
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function now() {
  const d = new Date();
  return {
    fecha: d.toLocaleDateString("es-CO", { day: "2-digit", month: "2-digit", year: "numeric" }),
    hora: d.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }),
    iso: d.toISOString(),
  };
}

function initials(name) {
  return name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function GPSTracker({ onCoords }) {
  const [status, setStatus] = useState("loading"); // loading | ok | error
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus("error");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const c = {
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6),
        };
        setCoords(c);
        setStatus("ok");
        onCoords(c);
      },
      () => setStatus("error"),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  return (
    <div className="gps-card">
      <div className={`gps-dot ${status}`} />
      <div className="gps-info">
        <div className="gps-label">Ubicación GPS</div>
        <div className="gps-coords">
          {status === "loading" && "Obteniendo ubicación…"}
          {status === "ok" && `${coords.lat}, ${coords.lng}`}
          {status === "error" && "No se pudo obtener ubicación"}
        </div>
      </div>
      {status === "ok" && <Icon path={icons.check} size={18} color="var(--success)" />}
    </div>
  );
}

function PhotoPicker({ photos, onChange, max = 10 }) {
  const inputRef = useRef();

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    const remaining = max - photos.length;
    const toAdd = files.slice(0, remaining).map(f => ({
      url: URL.createObjectURL(f),
      name: f.name,
      file: f,
    }));
    onChange([...photos, ...toAdd]);
  };

  const remove = (i) => {
    const next = [...photos];
    next.splice(i, 1);
    onChange(next);
  };

  return (
    <div>
      <div className="photo-grid">
        {photos.map((p, i) => (
          <div key={i} className="photo-thumb-wrap">
            <img src={p.url} alt="foto" />
            <button className="photo-remove" onClick={() => remove(i)}>
              <Icon path={icons.trash} size={12} />
            </button>
          </div>
        ))}
        {photos.length < max && (
          <button className="photo-add-btn" onClick={() => inputRef.current.click()}>
            <Icon path={icons.camera} size={20} />
            <span>Foto</span>
          </button>
        )}
      </div>
      <div style={{ fontSize: 11, color: "var(--text3)" }}>
        {photos.length}/{max} fotos añadidas
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        multiple
        className="hidden-input"
        onChange={handleFiles}
      />
    </div>
  );
}

// ─── SCREENS ──────────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }) {
  const [cedula, setCedula] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!cedula.trim()) { setError("Ingresa tu número de cédula."); return; }
    setLoading(true);
    setError("");
    setTimeout(() => {
      const user = COORDINADORES.find(c => c.cedula === cedula.trim());
      if (user) {
        onLogin(user);
      } else {
        setError("Cédula no encontrada. Verifica e intenta de nuevo.");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="login-screen">
      <div className="brand">
        <div className="brand-logo">SG</div>
        <div className="brand-name">Servigecom</div>
        <div className="brand-sub">Supervisión Operativa</div>
      </div>

      <div className="login-card">
        <div className="login-title">Bienvenido</div>
        <div className="login-hint">Ingresa tu número de cédula para acceder</div>

        {error && <div className="error-msg">{error}</div>}

        <div className="field">
          <label>Número de cédula</label>
          <input
            type="number"
            inputMode="numeric"
            placeholder="Ej: 12345678"
            value={cedula}
            onChange={e => setCedula(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleLogin()}
            autoFocus
          />
        </div>

        <button className="btn btn-primary" onClick={handleLogin} disabled={loading}>
          {loading ? <><div className="spinner" /> Validando…</> : "Ingresar"}
        </button>
      </div>
    </div>
  );
}

function DashboardScreen({ user, onNavigate, visitas, novedades }) {
  const t = now();

  return (
    <>
      <div className="screen">
        <div className="greeting">
          <div className="greeting-sub">Hola,</div>
          <div className="greeting-name">{user.nombre.split(" ")[0]}</div>
          <div className="date-badge">
            <Icon path={icons.clock} size={12} />
            {t.fecha} · {t.hora}
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-num">{visitas.length}</div>
            <div className="stat-lbl">Visitas</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{novedades.length}</div>
            <div className="stat-lbl">Novedades</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{CONJUNTOS.length}</div>
            <div className="stat-lbl">Conjuntos</div>
          </div>
        </div>

        <div className="section-title">Acciones rápidas</div>

        <div className="action-grid">
          <div className="action-card" onClick={() => onNavigate("visita")}>
            <div className="action-icon orange">
              <Icon path={icons.building} size={22} />
            </div>
            <div>
              <div className="action-label">Registrar Visita</div>
              <div className="action-desc">Nueva llegada a conjunto</div>
            </div>
          </div>

          <div className="action-card" onClick={() => onNavigate("novedad")}>
            <div className="action-icon red">
              <Icon path={icons.alert} size={22} />
            </div>
            <div>
              <div className="action-label">Registrar Novedad</div>
              <div className="action-desc">Llegada tarde u otro evento</div>
            </div>
          </div>

          <div className="action-card wide" onClick={() => onNavigate("historial")}>
            <div className="action-icon green">
              <Icon path={icons.file} size={22} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="action-label">Ver Historial</div>
              <div className="action-desc">Visitas y novedades registradas hoy</div>
            </div>
          </div>
        </div>

        {visitas.length > 0 && (
          <>
            <div className="section-title">Última visita</div>
            <div className="action-card wide" style={{ cursor: "default" }}>
              <div className="action-icon blue">
                <Icon path={icons.building} size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="action-label">{visitas[visitas.length - 1].conjunto}</div>
                <div className="action-desc">{visitas[visitas.length - 1].hora} · {visitas[visitas.length - 1].fecha}</div>
              </div>
              <div className="chip orange">Registrada</div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function VisitaScreen({ user, onBack, onSave }) {
  const [conjunto, setConjunto] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [fotos, setFotos] = useState([]);
  const [coords, setCoords] = useState(null);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const t = now();

  const handleSave = () => {
    if (!conjunto) { alert("Selecciona un conjunto."); return; }
    setSaving(true);
    setTimeout(() => {
      const registro = {
        id: "V" + Date.now(),
        fecha: t.fecha,
        hora: t.hora,
        coordinador: user.nombre,
        conjunto: CONJUNTOS.find(c => c.id === conjunto)?.nombre,
        observaciones,
        fotos: fotos.length,
        coords,
      };
      onSave(registro);
      setSaving(false);
      setDone(true);
    }, 1200);
  };

  if (done) {
    return (
      <div className="success-screen">
        <div className="success-icon">
          <Icon path={icons.check} size={36} />
        </div>
        <div className="success-title">¡Visita registrada!</div>
        <div className="success-msg">
          La visita al conjunto fue guardada exitosamente con hora, fecha y ubicación GPS.
        </div>
        <button className="btn btn-primary" onClick={onBack}>
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <button className="icon-btn" onClick={onBack}>
          <Icon path={icons.back} size={18} />
        </button>
        <div>
          <div className="screen-title">Registrar Visita</div>
          <div className="screen-subtitle">{t.fecha} · {t.hora}</div>
        </div>
      </div>

      <GPSTracker onCoords={setCoords} />

      <div className="field">
        <label>Conjunto residencial</label>
        <select value={conjunto} onChange={e => setConjunto(e.target.value)}>
          <option value="">Seleccionar conjunto…</option>
          {CONJUNTOS.map(c => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Observaciones</label>
        <textarea
          placeholder="Descripción general de la visita…"
          value={observaciones}
          onChange={e => setObservaciones(e.target.value)}
        />
      </div>

      <div className="field">
        <label>Fotografías de la visita</label>
        <PhotoPicker photos={fotos} onChange={setFotos} max={10} />
      </div>

      <button className="btn btn-primary mt-16" onClick={handleSave} disabled={saving}>
        {saving ? <><div className="spinner" /> Guardando…</> : <><Icon path={icons.check} size={18} /> Guardar Visita</>}
      </button>
    </div>
  );
}

function NovedadScreen({ user, onBack, onSave }) {
  const [busqueda, setBusqueda] = useState("");
  const [operarioSel, setOperarioSel] = useState(null);
  const [conjunto, setConjunto] = useState("");
  const [observacion, setObservacion] = useState("");
  const [fotos, setFotos] = useState([]);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const t = now();

  const filtrados = busqueda.length >= 2
    ? OPERARIOS.filter(o =>
        o.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        o.documento.includes(busqueda)
      )
    : [];

  const handleSave = () => {
    if (!operarioSel) { alert("Selecciona un operario."); return; }
    if (!conjunto) { alert("Selecciona el conjunto."); return; }
    if (!observacion.trim()) { alert("Escribe la observación."); return; }
    setSaving(true);
    setTimeout(() => {
      const registro = {
        id: "N" + Date.now(),
        tipo: "Llegada tarde",
        fecha: t.fecha,
        hora: t.hora,
        operario: operarioSel.nombre,
        conjunto: CONJUNTOS.find(c => c.id === conjunto)?.nombre,
        coordinador: user.nombre,
        observacion,
        fotos: fotos.length,
        estado: "Pendiente",
      };
      onSave(registro);
      setSaving(false);
      setDone(true);
    }, 1500);
  };

  if (done) {
    return (
      <div className="success-screen">
        <div className="success-icon">
          <Icon path={icons.check} size={36} />
        </div>
        <div className="success-title">¡Novedad registrada!</div>
        <div className="success-msg">
          El reporte disciplinario fue generado automáticamente y enviado al gerente por correo electrónico con el PDF adjunto.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
          <button className="btn btn-secondary" style={{ background: "rgba(76,175,125,0.1)", border: "1px solid rgba(76,175,125,0.3)", color: "var(--success)" }}>
            <Icon path={icons.file} size={18} /> Ver PDF generado
          </button>
          <button className="btn btn-primary" onClick={onBack}>
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="screen-header">
        <button className="icon-btn" onClick={onBack}>
          <Icon path={icons.back} size={18} />
        </button>
        <div>
          <div className="screen-title">Registrar Novedad</div>
          <div className="screen-subtitle">Llegada tarde · {t.fecha}</div>
        </div>
      </div>

      <div className="field">
        <label>Buscar operario</label>
        <div style={{ position: "relative" }}>
          <input
            type="text"
            placeholder="Nombre o número de documento…"
            value={busqueda}
            onChange={e => { setBusqueda(e.target.value); setOperarioSel(null); }}
            style={{ paddingLeft: 42 }}
          />
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text3)" }}>
            <Icon path={icons.search} size={16} />
          </span>
        </div>
      </div>

      {filtrados.length > 0 && !operarioSel && (
        <div className="operario-result" style={{ marginBottom: 20 }}>
          {filtrados.map(op => (
            <div
              key={op.id}
              className="operario-item"
              onClick={() => {
                setOperarioSel(op);
                setBusqueda(op.nombre);
                setConjunto(op.conjunto);
              }}
            >
              <div className="operario-avatar">{initials(op.nombre)}</div>
              <div>
                <div className="operario-name">{op.nombre}</div>
                <div className="operario-doc">Doc: {op.documento}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {operarioSel && (
        <div className="gps-card" style={{ marginBottom: 20 }}>
          <div className="operario-avatar">{initials(operarioSel.nombre)}</div>
          <div className="gps-info">
            <div className="gps-label">Operario seleccionado</div>
            <div className="gps-coords" style={{ fontFamily: "inherit", fontSize: 14 }}>{operarioSel.nombre}</div>
          </div>
          <Icon path={icons.check} size={18} color="var(--success)" />
        </div>
      )}

      <div className="field">
        <label>Conjunto</label>
        <select value={conjunto} onChange={e => setConjunto(e.target.value)}>
          <option value="">Seleccionar conjunto…</option>
          {CONJUNTOS.map(c => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Observación</label>
        <textarea
          placeholder="Describe la novedad de forma clara y detallada…"
          value={observacion}
          onChange={e => setObservacion(e.target.value)}
        />
      </div>

      <div className="field">
        <label>Fotografías de evidencia</label>
        <PhotoPicker photos={fotos} onChange={setFotos} max={10} />
      </div>

      <div style={{
        background: "rgba(245,166,35,0.06)",
        border: "1px solid rgba(245,166,35,0.2)",
        borderRadius: 10,
        padding: "12px 16px",
        fontSize: 12,
        color: "var(--text2)",
        marginBottom: 16,
        lineHeight: 1.5,
      }}>
        ⚡ Al guardar, se generará automáticamente un <strong style={{ color: "var(--accent)" }}>PDF disciplinario</strong> y se enviará por correo al gerente.
      </div>

      <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
        {saving
          ? <><div className="spinner" /> Generando reporte…</>
          : <><Icon path={icons.alert} size={18} /> Guardar y Enviar Reporte</>
        }
      </button>
    </div>
  );
}

function HistorialScreen({ user, onBack, visitas, novedades }) {
  const [tab, setTab] = useState("visitas");

  return (
    <div className="screen">
      <div className="screen-header">
        <button className="icon-btn" onClick={onBack}>
          <Icon path={icons.back} size={18} />
        </button>
        <div>
          <div className="screen-title">Historial</div>
          <div className="screen-subtitle">{user.nombre}</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["visitas", "novedades"].map(t => (
          <button
            key={t}
            className={`btn btn-sm ${tab === t ? "btn-primary" : "btn-secondary"}`}
            style={{ flex: 1 }}
            onClick={() => setTab(t)}
          >
            {t === "visitas" ? `Visitas (${visitas.length})` : `Novedades (${novedades.length})`}
          </button>
        ))}
      </div>

      {tab === "visitas" && (
        visitas.length === 0
          ? <div style={{ textAlign: "center", color: "var(--text3)", padding: "40px 0", fontSize: 14 }}>No hay visitas registradas aún</div>
          : visitas.map(v => (
            <div key={v.id} className="action-card wide" style={{ marginBottom: 10, cursor: "default" }}>
              <div className="action-icon blue"><Icon path={icons.building} size={20} /></div>
              <div style={{ flex: 1 }}>
                <div className="action-label">{v.conjunto}</div>
                <div className="action-desc">{v.fecha} · {v.hora} · {v.fotos} fotos</div>
              </div>
              <div className="chip orange">OK</div>
            </div>
          ))
      )}

      {tab === "novedades" && (
        novedades.length === 0
          ? <div style={{ textAlign: "center", color: "var(--text3)", padding: "40px 0", fontSize: 14 }}>No hay novedades registradas aún</div>
          : novedades.map(n => (
            <div key={n.id} className="action-card wide" style={{ marginBottom: 10, cursor: "default" }}>
              <div className="action-icon red"><Icon path={icons.alert} size={20} /></div>
              <div style={{ flex: 1 }}>
                <div className="action-label">{n.operario}</div>
                <div className="action-desc">{n.conjunto} · {n.fecha} · {n.fotos} fotos</div>
              </div>
              <div className="chip" style={{ background: "rgba(224,92,92,0.1)", borderColor: "rgba(224,92,92,0.3)", color: "var(--danger)" }}>
                {n.estado}
              </div>
            </div>
          ))
      )}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState("dashboard");
  const [visitas, setVisitas] = useState([]);
  const [novedades, setNovedades] = useState([]);

  const handleLogout = () => { setUser(null); setScreen("dashboard"); };

  if (!user) return (
    <>
      <style>{style}</style>
      <LoginScreen onLogin={setUser} />
    </>
  );

  return (
    <>
      <style>{style}</style>
      <div className="app">
        {screen === "dashboard" && (
          <>
            <div className="header">
              <div className="header-left">
                <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, var(--accent), var(--accent2))", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14, color: "#0f1117" }}>SG</div>
                <div className="header-user">
                  <strong>{user.nombre.split(" ")[0]}</strong>
                  {user.rol}
                </div>
              </div>
              <button className="icon-btn" onClick={handleLogout} title="Cerrar sesión">
                <Icon path={icons.logout} size={18} />
              </button>
            </div>
            <DashboardScreen user={user} onNavigate={setScreen} visitas={visitas} novedades={novedades} />
          </>
        )}

        {screen === "visita" && (
          <VisitaScreen
            user={user}
            onBack={() => setScreen("dashboard")}
            onSave={(v) => { setVisitas(prev => [...prev, v]); }}
          />
        )}

        {screen === "novedad" && (
          <NovedadScreen
            user={user}
            onBack={() => setScreen("dashboard")}
            onSave={(n) => { setNovedades(prev => [...prev, n]); }}
          />
        )}

        {screen === "historial" && (
          <HistorialScreen
            user={user}
            onBack={() => setScreen("dashboard")}
            visitas={visitas}
            novedades={novedades}
          />
        )}
      </div>
    </>
  );
}
