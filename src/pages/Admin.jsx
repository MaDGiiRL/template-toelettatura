import { useState } from "react";
import { addImage, listImages, removeImage } from "../services/galleryStore.js";

const PASS = "admin123";

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pwd, setPwd] = useState("");
  const [items, setItems] = useState(() => listImages());

  const login = (e) => {
    e.preventDefault();
    if (pwd === PASS) setAuthed(true);
  };

  const onFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const r = new FileReader();
    r.onload = () => setItems(addImage({ dataUrl: String(r.result) }));
    r.readAsDataURL(file);
  };

  return (
    <div style={{ minHeight: "100vh", padding: 30 }}>
      {!authed ? (
        <form onSubmit={login} style={{ maxWidth: 340 }}>
          <div style={{ fontWeight: 800, fontSize: 22 }}>Admin</div>
          <input
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            type="password"
            placeholder="Password"
            style={{ marginTop: 12, width:"100%", padding:"12px 14px", borderRadius:16, border:"1px solid rgba(0,0,0,.10)" }}
          />
          <button style={{ marginTop: 10, padding:"10px 16px", borderRadius:999, border:"1px solid rgba(0,0,0,.10)", background:"rgba(255,255,255,.70)", fontWeight:600 }}>
            Accedi
          </button>
          <div style={{ marginTop: 8, color:"rgba(0,0,0,.60)", fontSize: 12 }}>demo: admin123</div>
        </form>
      ) : (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap: 12 }}>
            <div style={{ fontWeight: 800, fontSize: 18 }}>Upload Gallery</div>
            <div style={{ display:"flex", gap: 10 }}>
              <a href="/" style={{ padding:"10px 16px", borderRadius:999, border:"1px solid rgba(0,0,0,.10)", background:"rgba(255,255,255,.70)", fontWeight:600, textDecoration:"none", color:"#121216" }}>
                Torna al sito
              </a>
              <button onClick={() => setAuthed(false)} style={{ padding:"10px 16px", borderRadius:999, border:"1px solid rgba(0,0,0,.10)", background:"rgba(255,255,255,.70)", fontWeight:600 }}>
                Logout
              </button>
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <input type="file" accept="image/*" onChange={(e)=>onFile(e.target.files?.[0])} />
          </div>

          <div style={{ marginTop: 16, display:"grid", gap: 12, gridTemplateColumns:"repeat(3, minmax(0, 1fr))" }}>
            {items.map((img) => (
              <div key={img.id} style={{ border:"1px solid rgba(0,0,0,.10)", borderRadius:24, overflow:"hidden" }}>
                <div style={{ aspectRatio:"4/3", background:"rgba(255,255,255,.40)" }}>
                  <img src={img.dataUrl} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                </div>
                <div style={{ padding: 10 }}>
                  <button onClick={() => setItems(removeImage(img.id))}
                    style={{ padding:"8px 12px", borderRadius:999, border:"1px solid rgba(0,0,0,.10)", background:"rgba(255,255,255,.70)", fontWeight:600 }}>
                    Elimina
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
