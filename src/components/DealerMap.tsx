import { APIProvider, Map, AdvancedMarker, InfoWindow } from "@vis.gl/react-google-maps";
import { useState } from "react";
import { Zap } from "lucide-react";

interface DealerPin {
  id: string;
  name: string;
  city: string;
  state: string;
  type: string;
  deliveries: string;
  latLng: { lat: number; lng: number };
}

interface DealerMapProps {
  dealers: DealerPin[];
  selectedDealerId?: string | null;
  onPinClick: (dealer: DealerPin) => void;
}

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string;

export default function DealerMap({ dealers, selectedDealerId, onPinClick }: DealerMapProps) {
  const [activePin, setActivePin] = useState<DealerPin | null>(null);

  return (
    <APIProvider apiKey={API_KEY} region="IN" language="en">
      <div className="relative w-full h-full">
        <Map
          mapId="autonxt-dealer-map"
          defaultCenter={{ lat: 20.5937, lng: 78.9629 }}
          defaultZoom={5}
          gestureHandling="cooperative"
          style={{ width: "100%", height: "100%" }}
          internalUsageAttributionIds={["gmp_git_agentskills_v1"]}
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl
          zoomControl
        >
          {dealers.map((dealer) => (
            <AdvancedMarker
              key={dealer.id}
              position={{ lat: dealer.latLng.lat, lng: dealer.latLng.lng }}
              title={dealer.name}
              onClick={() => {
                setActivePin(dealer);
                onPinClick(dealer);
              }}
            >
              <div
                className={`flex flex-col items-center cursor-pointer transition-transform duration-200 ${
                  selectedDealerId === dealer.id ? "scale-125" : "hover:scale-110"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shadow-xl border-2 transition-colors duration-200 ${
                    selectedDealerId === dealer.id
                      ? "bg-[#B91C1C] border-white text-white ring-4 ring-red-400/40"
                      : "bg-white border-[#B91C1C] text-[#B91C1C]"
                  }`}
                >
                  <Zap className="w-4 h-4 fill-current" />
                </div>
                <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-[#B91C1C] mt-[-1px]" />
              </div>
            </AdvancedMarker>
          ))}

          {activePin && (
            <InfoWindow
              position={{ lat: activePin.latLng.lat, lng: activePin.latLng.lng }}
              pixelOffset={[0, -52]}
              onCloseClick={() => setActivePin(null)}
            >
              <div className="min-w-[190px] p-1">
                <p className="font-bold text-gray-900 text-[13px] leading-tight">{activePin.name}</p>
                <p className="text-[11px] text-red-600 font-semibold mt-0.5">
                  📍 {activePin.city}, {activePin.state}
                </p>
                <p className="text-[11px] text-gray-500 mt-1">{activePin.deliveries}</p>
                <p className="text-[10px] text-gray-400 mt-0.5 italic">{activePin.type}</p>
              </div>
            </InfoWindow>
          )}
        </Map>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 z-10 bg-white/90 backdrop-blur-md border border-gray-200 rounded-xl px-3 py-2 text-[11px] text-gray-600 flex items-center gap-2 shadow pointer-events-none">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B91C1C] animate-pulse flex-shrink-0" />
          AutoNxt Authorized 3S Partner Hub — Click pin for details
        </div>
      </div>
    </APIProvider>
  );
}
