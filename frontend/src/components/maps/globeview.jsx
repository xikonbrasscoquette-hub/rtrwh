import { Ion } from 'cesium';
Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI0ZjY5ZjEyNS01YTQ5LTQzODYtYmZkYy1iODI5ODUyYzliZTAiLCJpZCI6Mzg3OTQyLCJpYXQiOjE3NzA0MDcwOTR9.HjSzS557YTiKJhhNgMerDPPNJ8XB94ecQw_YMzVA2kk';
import { useEffect, useRef } from "react";
import * as Cesium from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

export default function GlobeView() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    // ❌ Kill Ion dependency completely
    Cesium.Ion.defaultAccessToken = undefined;

    const viewer = new Cesium.Viewer(ref.current, {
      imageryProvider: new Cesium.UrlTemplateImageryProvider({
        url: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      }),

      baseLayerPicker: false,
      timeline: false,
      animation: false,
      sceneModePicker: false,
      fullscreenButton: false,
      navigationHelpButton: false,
      geocoder: true,
      homeButton: true,
    });

    // ✅ Force Earth view
    viewer.scene.globe.show = true;
    viewer.scene.skyBox.show = false;

    // ✅ Zoom correctly to Navi Mumbai
    viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(
        73.1195,
        19.0461,
        5000
      ),
    });

    return () => viewer.destroy();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
      }}
    />
  );
}
