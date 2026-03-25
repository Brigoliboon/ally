"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { FiMapPin, FiNavigation, FiPhone, FiX, FiChevronLeft, FiShield, FiClock, FiAlertTriangle, FiInfo, FiCheckCircle } from "react-icons/fi";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

interface Location {
  lat: number;
  lng: number;
}

interface PoliceStation {
  name: string;
  address: string;
  distance: number;
  location: Location;
  contact?: string;
}

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

// Emergency hotlines data
const emergencyHotlines = [
  { name: "National Emergency Hotline", number: "911", description: "24/7 emergency response" },
  { name: "PNP Emergency", number: "(02) 8722-0650", description: "Philippine National Police" },
  { name: "NDRRMC", number: "(02) 8911-5061", description: "Disaster response" },
  { name: "DOTC Hotline", number: "134", description: "Transport concerns" },
];

// Safety tips
const safetyTips = [
  { title: "Emergency Numbers", description: "Save 911 and local police numbers in your phone" },
  { title: "Share Location", description: "Let trusted contacts know your whereabouts" },
  { title: "Stay Aware", description: "Be conscious of your surroundings at all times" },
  { title: "Trust Instincts", description: "If something feels wrong, leave immediately" },
];

export default function NearestPolicePage() {
  const router = useRouter();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const mapboxglRef = useRef<typeof mapboxgl | null>(null);
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [policeStations, setPoliceStations] = useState<PoliceStation[]>([]);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedStation, setSelectedStation] = useState<PoliceStation | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<"map" | "list">("map");

  const getUserLocation = (): Promise<Location> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by your browser"));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (err) => {
          reject(new Error(err.message));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    });
  };

  const calculateDistance = (loc1: Location, loc2: Location): number => {
    const R = 6371e3;
    const φ1 = loc1.lat * Math.PI / 180;
    const φ2 = loc2.lat * Math.PI / 180;
    const Δφ = (loc2.lat - loc1.lat) * Math.PI / 180;
    const Δλ = (loc2.lng - loc1.lng) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const findNearbyPoliceStations = async (location: Location) => {
    setLocating(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/police%20station.json?` +
          `proximity=${location.lng},${location.lat}&` +
          `radius=50000&` +
          `limit=10&` +
          `country=ph&` +
          `language=en&` +
          `access_token=${MAPBOX_TOKEN}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch police stations");
      }

      const data = await response.json();

      const stations: PoliceStation[] = data.features
        .map((feature: any) => ({
          name: feature.place_name.split(",")[0],
          address: feature.place_name,
          distance: feature.distance || calculateDistance(location, {
            lat: feature.geometry.coordinates[1],
            lng: feature.geometry.coordinates[0],
          }),
          location: {
            lat: feature.geometry.coordinates[1],
            lng: feature.geometry.coordinates[0],
          },
        }))
        .sort((a, b) => a.distance - b.distance);

      setPoliceStations(stations);

      if (mapRef.current && mapboxglRef.current) {
        const markers = document.querySelectorAll('.mapboxgl-marker');
        markers.forEach(marker => marker.remove());

        const mbx = mapboxglRef.current;

        stations.forEach((station, index) => {
          const el = document.createElement("div");
          el.style.width = "36px";
          el.style.height = "36px";
          el.style.backgroundColor = index === 0 ? "#2563eb" : "#3b82f6";
          el.style.borderRadius = "50%";
          el.style.border = "3px solid white";
          el.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
          el.style.cursor = "pointer";
          el.style.display = "flex";
          el.style.alignItems = "center";
          el.style.justifyContent = "center";
          el.innerHTML = `<span style="color: white; font-size: 16px; font-weight: bold;">${index + 1}</span>`;

          el.addEventListener("click", () => setSelectedStation(station));

          new mbx.Marker(el)
            .setLngLat([station.location.lng, station.location.lat])
            .setPopup(
              new mbx.Popup({ offset: 25 }).setHTML(
                `<div style="padding: 8px;">
                  <strong style="font-size: 14px; color: #1e40af;">${station.name}</strong>
                  <p style="font-size: 12px; margin: 6px 0; color: #6b7280;">${station.address}</p>
                  <p style="font-size: 13px; color: #2563eb; font-weight: 600;">${(station.distance / 1000).toFixed(2)} km away</p>
                </div>`
              )
            )
            .addTo(mapRef.current!);
        });

        // Fit bounds to show all markers
        if (stations.length > 0) {
          const bounds = new mbx.LngLatBounds();
          stations.forEach(station => {
            bounds.extend([station.location.lng, station.location.lat]);
          });
          mapRef.current.fitBounds(bounds, { padding: 50 });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLocating(false);
    }
  };

  const handleLocateMe = async () => {
    try {
      const location = await getUserLocation();
      setUserLocation(location);

      if (mapRef.current && mapboxglRef.current) {
        mapRef.current.flyTo({
          center: [location.lng, location.lat],
          zoom: 14,
          essential: true,
          speed: 0.8,
        });

        const existingMarkers = document.querySelectorAll('.user-location-marker');
        existingMarkers.forEach(marker => marker.remove());

        const userMarker = document.createElement("div");
        userMarker.className = "user-location-marker";
        userMarker.style.width = "24px";
        userMarker.style.height = "24px";
        userMarker.style.backgroundColor = "#10b981";
        userMarker.style.borderRadius = "50%";
        userMarker.style.border = "4px solid white";
        userMarker.style.boxShadow = "0 0 0 4px rgba(16, 185, 129, 0.3), 0 4px 12px rgba(0,0,0,0.2)";

        new mapboxglRef.current.Marker(userMarker)
          .setLngLat([location.lng, location.lat])
          .addTo(mapRef.current);
      }

      await findNearbyPoliceStations(location);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to get your location");
    }
  };

  const getDirections = (station: PoliceStation) => {
    if (!userLocation) return;
    const url = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${station.location.lat},${station.location.lng}&travelmode=driving`;
    window.open(url, "_blank");
  };

  const callStation = () => {
    window.location.href = "tel:911";
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    const loadMapbox = async () => {
      const mapboxgl = await import("mapbox-gl");
      mapboxgl.default.accessToken = MAPBOX_TOKEN;
      mapboxglRef.current = mapboxgl.default;
      await import("mapbox-gl/dist/mapbox-gl.css");

      const map = new mapboxgl.default.Map({
        container: mapContainerRef.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center: [121.7740, 12.8797],
        zoom: 6,
        attributionControl: false,
      });

      map.addControl(new mapboxgl.default.AttributionControl({ compact: true }));
      map.addControl(new mapboxgl.default.NavigationControl());
      mapRef.current = map;
      setMapLoaded(true);
    };

    loadMapbox();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (mapLoaded) {
      handleLocateMe();
    }
  }, [mapLoaded]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-sm sticky top-0 z-30 border-b border-blue-100 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <FiChevronLeft className="w-6 h-6" />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex items-center gap-3">
              <FiShield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Police Assistance
              </h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">Find Nearest Police Station</h2>
            <p className="text-blue-100 text-lg">Quick access to police assistance in your area</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 -mt-6">
        {/* Search Box */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <FiMapPin className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-gray-700 dark:text-gray-300">Search Location</span>
          </div>
          <input
            type="text"
            placeholder="Search for a city, barangay, or landmark..."
            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white transition-all"
            onChange={async (e) => {
              const query = e.target.value;
              if (query.length > 3) {
                try {
                  const response = await fetch(
                    `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?` +
                      `country=ph&access_token=${MAPBOX_TOKEN}`
                  );
                  const data = await response.json();
                  if (data.features.length > 0 && mapRef.current) {
                    const feature = data.features[0];
                    mapRef.current.flyTo({
                      center: feature.geometry.coordinates,
                      zoom: 14,
                      duration: 2000,
                    });
                  }
                } catch (err) {
                  console.error(err);
                }
              }
            }}
          />
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={handleLocateMe}
            disabled={locating || !mapLoaded}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiNavigation className="w-5 h-5" />
            {locating ? "Finding..." : "Locate Me"}
          </button>
          <button
            onClick={() => setActiveTab(activeTab === "map" ? "list" : "map")}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 transition-all font-semibold"
          >
            {activeTab === "map" ? (
              <>
                <FiMapPin className="w-5 h-5" />
                Show List
              </>
            ) : (
              <>
                <FiShield className="w-5 h-5" />
                Show Map
              </>
            )}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 flex items-start gap-3">
            <FiAlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Error</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Map */}
        {activeTab === "map" && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-6">
            <div className="relative h-[500px]">
              <div ref={mapContainerRef} className="w-full h-full" />
              {!mapLoaded && (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-400 font-medium text-lg">Loading map...</p>
                    <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Preparing your location</p>
                  </div>
                </div>
              )}
              {locating && mapLoaded && (
                <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">Finding stations...</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Police Stations List */}
        {activeTab === "list" && policeStations.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Nearby Police Stations
              </h2>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm font-semibold">
                {policeStations.length} found
              </span>
            </div>
            <div className="space-y-3">
              {policeStations.map((station, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedStation(station)}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    selectedStation?.name === station.name
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md"
                      : "border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-700 dark:text-blue-400 font-bold">{index + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {station.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {station.address}
                        </p>
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-2 font-semibold">
                          {(station.distance / 1000).toFixed(2)} km away
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          getDirections(station);
                        }}
                        className="p-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md"
                        title="Get Directions"
                      >
                        <FiNavigation className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          callStation();
                        }}
                        className="p-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors shadow-md"
                        title="Call"
                      >
                        <FiPhone className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Emergency Hotlines */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-6 mb-6 border border-red-100 dark:border-red-800">
          <div className="flex items-center gap-3 mb-4">
            <FiAlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Emergency Hotlines</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {emergencyHotlines.map((hotline, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
                <p className="font-semibold text-gray-900 dark:text-white">{hotline.name}</p>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">{hotline.number}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{hotline.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 mb-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <FiInfo className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Safety Tips</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {safetyTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <FiCheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{tip.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Location Display */}
        {userLocation && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-semibold text-green-700 dark:text-green-400">Your Location</span>
            </div>
            <p className="text-sm text-green-600 dark:text-green-400 mt-2 font-mono">
              {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
            </p>
          </div>
        )}
      </div>

      {/* Selected Station Modal */}
      {selectedStation && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedStation(null)} />
          <div className="relative bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-3xl w-full max-w-md p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <button
              onClick={() => setSelectedStation(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <FiX className="w-6 h-6 text-gray-500" />
            </button>
            <div className="w-12 h-1 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mb-4"></div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <FiShield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedStation.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-semibold">
                  {(selectedStation.distance / 1000).toFixed(2)} km away
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 mb-6">
              <FiMapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600 dark:text-gray-400">{selectedStation.address}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => getDirections(selectedStation)}
                className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-semibold shadow-lg"
              >
                <FiNavigation className="w-5 h-5" />
                Directions
              </button>
              <button
                onClick={() => callStation()}
                className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all font-semibold shadow-lg"
              >
                <FiPhone className="w-5 h-5" />
                Call Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
            <FiClock className="w-4 h-4" />
            <span>Available 24/7 for emergency assistance</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
