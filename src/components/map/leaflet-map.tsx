import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";

import type { MapViewProps } from "./types";

function pinIcon(tone: string, selected: boolean): L.DivIcon {
  const size = selected ? 30 : 22;
  return L.divIcon({
    className: "",
    html: `<span class="map-pin map-pin--${tone}${selected ? " map-pin--selected" : ""}"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

function popupContent(label: string, detail: string | null): HTMLElement {
  const wrapper = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = label;
  wrapper.append(title);
  if (detail) {
    const text = document.createElement("div");
    text.textContent = detail;
    wrapper.append(text);
  }
  return wrapper;
}

/** Browser-only: load through MapView, never import this file directly. */
export default function LeafletMap({
  markers,
  route,
  center,
  zoom,
  selectedId,
  onSelect,
  label,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelect);
  const initialView = useRef({ center, zoom });

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const map = L.map(container, { scrollWheelZoom: false }).setView(
      initialView.current.center,
      initialView.current.zoom,
    );
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);
    mapRef.current = map;
    layerRef.current = L.layerGroup().addTo(map);
    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();

    for (const marker of markers) {
      const selected = marker.id === selectedId;
      const pin = L.marker([marker.lat, marker.lng], {
        icon: pinIcon(marker.tone, selected),
        title: marker.label,
        alt: marker.label,
        zIndexOffset: selected ? 1000 : 0,
      })
        .bindPopup(popupContent(marker.label, marker.detail))
        .on("click", () => onSelectRef.current?.(marker.id))
        .addTo(layer);
      if (selected) {
        map.panTo([marker.lat, marker.lng]);
        pin.openPopup();
      }
    }

    if (route && route.length > 1) {
      const line = L.polyline(route, { className: "map-route" }).addTo(layer);
      map.fitBounds(line.getBounds(), { padding: [40, 40] });
    }
  }, [markers, route, selectedId]);

  return <div ref={containerRef} role="application" aria-label={label} className="size-full" />;
}
