import { useEffect, useRef } from "react";
import useKakaoLoader from "../hooks/useKakaoLoader";

const MapView = () => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const infoRef = useRef(null);
  const { ready, error } = useKakaoLoader();

  useEffect(() => {
    if (!ready || mapInstanceRef.current || !mapRef.current) return;

    window.kakao.maps.load(() => {
      const center = new window.kakao.maps.LatLng(37.5665, 126.978);
      mapInstanceRef.current = new window.kakao.maps.Map(mapRef.current, { center, level: 5 });
      infoRef.current = new window.kakao.maps.InfoWindow({ zIndex: 10, removable: true });
    });
  }, [ready]);

  return (
    <div className="relative h-full w-full">
      <div ref={mapRef} className="h-full w-full" />
      {error && (
        <div className="absolute inset-0 grid place-items-center text-sm text-red-500">{error.message}</div>
      )}
    </div>
  );
};

export default MapView;
