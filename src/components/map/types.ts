export type MapMarker = {
  id: string;
  lat: number;
  lng: number;
  label: string;
  detail: string | null;
  /** Matches a .map-pin--<tone> class in src/styles.css */
  tone: string;
};

export type MapViewProps = {
  markers: MapMarker[];
  route: [number, number][] | null;
  center: [number, number];
  zoom: number;
  selectedId: string | null;
  onSelect: ((id: string) => void) | null;
  label: string;
  className?: string;
};
