"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
// Fix for missing default icons in leaflet + next
import L from "leaflet";
import Link from "next/link";

const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const customIcon = new L.Icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

type MapProps = {
    properties: any[];
};

export default function PropertiesMap({ properties }: MapProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div className="map-placeholder">جاري تحميل الخريطة...</div>;

    const validProperties = properties.filter((p) => p.lat && p.lng);

    const centerPosition: [number, number] = validProperties.length > 0
        ? [validProperties[0].lat, validProperties[0].lng]
        : [24.7136, 46.6753]; // Default to Riyadh

    return (
        <div style={{ height: "500px", width: "100%", borderRadius: "8px", overflow: "hidden", border: "1px solid #e2e8f0" }}>
            <MapContainer center={centerPosition} zoom={12} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {validProperties.map((p) => (
                    <Marker key={p.id} position={[p.lat, p.lng]} icon={customIcon}>
                        <Popup>
                            <div style={{ textAlign: "right", direction: "rtl", fontFamily: "Arial" }}>
                                <strong>النشاط:</strong> {p.activity?.name || "غير محدد"}<br />
                                <strong>الموقع:</strong> {p.location}<br />
                                <strong>الإيجار:</strong> {p.annualRent} ريال<br />
                                <Link href={`/properties/${p.id}`} style={{ color: "var(--primary)", display: "block", marginTop: "8px" }}>
                                    عرض التفاصيل
                                </Link>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
