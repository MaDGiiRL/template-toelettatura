import { useEffect, useState } from "react";
import { listImages } from "../../services/galleryStore.js";
import CuteDecor from "./CuteDecor.jsx";
import DecorOverlay from "./DecorOverlay.jsx";

export default function Gallery() {
    const [items, setItems] = useState([]);

    useEffect(() => setItems(listImages()), []);

    return (
        <div style={{ position: "relative" }}>
            <CuteDecor count={10} />
            <DecorOverlay density={16} icons={4} seed={404} />

            <div style={{ position: "relative", zIndex: 1 }}>
                <div className="k-badge">
                    <span className="sticker" style={{ width: 24, height: 24, borderRadius: 10 }}>📸</span>
                    Gallery
                </div>

                <div style={{ marginTop: 12, fontSize: 32, fontWeight: 850, letterSpacing: "-0.04em" }}>
                    Prima / dopo ✨
                </div>

                {!items.length ? (
                    <div className="k-card" style={{ marginTop: 14, padding: 16, color: "rgba(0,0,0,.60)" }}>
                        Vuota (carica da <b>/admin</b>) 🐾
                    </div>
                ) : (
                    <div style={{ marginTop: 14 }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {items.slice(0, 9).map((img) => (
                            <div key={img.id} className="k-card" style={{ overflow: "hidden" }}>
                                <div style={{ aspectRatio: "4/3", background: "rgba(255,255,255,.40)" }}>
                                    <img
                                        src={img.dataUrl}
                                        alt=""
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        loading="lazy"
                                    />
                                </div>
                                <div style={{ padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <span className="k-badge">🐶 fluffy</span>
                                    <span className="k-badge">🎀 clean</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
