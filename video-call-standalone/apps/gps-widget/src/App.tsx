import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { emitWidgetEvent } from "@fms/utils";

function App() {
  const mapNodeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapNodeRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: mapNodeRef.current,
      style: "https://demotiles.maplibre.org/style.json",
      center: [77.1025, 28.7041],
      zoom: 10
    });

    const marker = new maplibregl.Marker({ color: "#f97316" })
      .setLngLat([77.1025, 28.7041])
      .setPopup(
        new maplibregl.Popup().setHTML(
          "<strong>VH-1102</strong><br/>Driver: Mira Shah<br/>Overspeed risk: No"
        )
      )
      .addTo(map);

    map.on("load", () => {
      map.addSource("route-playback", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: [
              [77.08, 28.68],
              [77.09, 28.69],
              [77.1025, 28.7041]
            ]
          },
          properties: {}
        }
      });
      map.addLayer({
        id: "route-playback-layer",
        type: "line",
        source: "route-playback",
        paint: {
          "line-color": "#38bdf8",
          "line-width": 4
        }
      });

      map.addSource("geofence", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [77.085, 28.698],
                [77.11, 28.698],
                [77.11, 28.715],
                [77.085, 28.715],
                [77.085, 28.698]
              ]
            ]
          },
          properties: {}
        }
      });
      map.addLayer({
        id: "geofence-layer",
        type: "fill",
        source: "geofence",
        paint: {
          "fill-color": "#22d3ee",
          "fill-opacity": 0.12
        }
      });
    });

    emitWidgetEvent({
      source: "gps-widget",
      type: "GPS_WIDGET_READY"
    });

    return () => {
      marker.remove();
      map.remove();
    };
  }, []);

  return (
    <div style={{ background: "#020617", color: "#f8fafc", minHeight: "100vh", padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>GPS Live Tracking Widget</h2>
      <p style={{ opacity: 0.8 }}>Live markers, route playback, geofence, and overspeed monitoring.</p>
      <div ref={mapNodeRef} style={{ height: 480, borderRadius: 12, overflow: "hidden" }} />
    </div>
  );
}

export default App;
