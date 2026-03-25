"use client";

import React, { useState, useEffect } from "react";
import { FiMapPin, FiNavigation } from "react-icons/fi";

interface Location {
  lat: number;
  lng: number;
}

interface PoliceStation {
  name: string;
  address: string;
  distance: string;
  location: Location;
  contact?: string;
}

interface MapboxFeature {
  place_name: string;
  geometry: {
    coordinates: [number, number];
  };
  distance?: number;
}

export default function NearestPoliceStation() {
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [policeStations, setPoliceStations] = useState<PoliceStation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mapbox API credentials - Replace with your actual token
  const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

  // Get user's current location
  const getUserLocation = () => {
    return new Promise<Location>((resolve, reject) => {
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

  // Search for nearby police stations using Mapbox Geocoding API
  const findNearbyPoliceStations = async (location: Location) => {
    if (!MAPBOX_TOKEN) {
      setError("Mapbox token not configured");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Use Mapbox Geocoding API with proximity search
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/police%20station.json?` +
          `proximity=${location.lng},${location.lat}&` +
          `radius=10000&` +
          `limit=5&` +
          `access_token=${MAPBOX_TOKEN}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch police stations");
      }

      const data = await response.json();

      const stations: PoliceStation[] = data.features.map(
        (feature: MapboxFeature) => ({
          name: feature.place_name.split(",")[0],
          address: feature.place_name,
          distance: feature.distance
            ? `${(feature.distance / 1000).toFixed(2)} km`
            : "Calculating...",
          location: {
            lat: feature.geometry.coordinates[1],
            lng: feature.geometry.coordinates[0],
          },
        })
      );

      setPoliceStations(stations);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  // Alternative: Use Mapbox POI Search (more accurate for businesses)
  const findNearbyPoliceStationsPOI = async (location: Location) => {
    if (!MAPBOX_TOKEN) {
      setError("Mapbox token not configured");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Using Mapbox Search API for POI
      const response = await fetch(
        `https://api.mapbox.com/search/search/v1?` +
          `q=police%20station&` +
          `latitude=${location.lat}&` +
          `longitude=${location.lng}&` +
          `radius=10000&` +
          `limit=5&` +
          `access_token=${MAPBOX_TOKEN}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch police stations");
      }

      const data = await response.json();

      const stations: PoliceStation[] = data.features.map(
        (feature: MapboxFeature) => ({
          name: feature.place_name.split(",")[0],
          address: feature.place_name,
          distance: feature.distance
            ? `${(feature.distance / 1000).toFixed(2)} km`
            : "Calculating...",
          location: {
            lat: feature.geometry.coordinates[1],
            lng: feature.geometry.coordinates[0],
          },
        })
      );

      setPoliceStations(stations);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleLocateMe = async () => {
    try {
      const location = await getUserLocation();
      setUserLocation(location);
      await findNearbyPoliceStations(location);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to get your location");
    }
  };

  const getDirections = (station: PoliceStation) => {
    if (!userLocation) return;
    
    // Open Google Maps or Mapbox for directions
    const url = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${station.location.lat},${station.location.lng}`;
    window.open(url, "_blank");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Nearest Police Station
      </h1>

      {/* Locate Button */}
      <button
        onClick={handleLocateMe}
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors font-medium disabled:bg-gray-400"
      >
        <FiNavigation className="w-6 h-6" />
        {loading ? "Finding..." : "Find Nearest Police Station"}
      </button>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {/* User Location */}
      {userLocation && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 text-green-700">
            <FiMapPin className="w-5 h-5" />
            <span className="font-medium">Your Location:</span>
          </div>
          <p className="text-sm text-green-600 mt-1">
            {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
          </p>
        </div>
      )}

      {/* Police Stations List */}
      {policeStations.length > 0 && (
        <div className="mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Nearby Police Stations
          </h2>
          {policeStations.map((station, index) => (
            <div
              key={index}
              className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{station.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{station.address}</p>
                  <p className="text-sm text-blue-600 mt-2 font-medium">
                    {station.distance} away
                  </p>
                </div>
                <button
                  onClick={() => getDirections(station)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                >
                  Directions
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Setup Instructions */}
      {!MAPBOX_TOKEN && (
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-semibold text-yellow-800">Setup Required</h3>
          <p className="text-sm text-yellow-700 mt-2">
            Add your Mapbox API token to <code className="bg-yellow-100 px-1 rounded">.env.local</code>:
          </p>
          <code className="block mt-2 p-2 bg-yellow-100 rounded text-sm">
            NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
          </code>
          <p className="text-xs text-yellow-600 mt-2">
            Get your token from{" "}
            <a
              href="https://account.mapbox.com/access-tokens/"
              target="_blank"
              className="underline"
            >
              mapbox.com
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
