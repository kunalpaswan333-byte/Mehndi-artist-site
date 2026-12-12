import React, { useCallback, useEffect, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  MapMouseEvent,
  Pin,
  useApiIsLoaded,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Check, LocateFixed, MapPin, Search, X } from 'lucide-react';
import { isMapsQuotaError, useAutocompleteSuggestions } from '../hooks/useAutocompleteSuggestions';

export interface SelectedMapLocation {
  address: string;
  lat: number;
  lng: number;
}

interface LocationMapModalProps {
  isOpen: boolean;
  initialLocation: SelectedMapLocation | null;
  onClose: () => void;
  onConfirmLocation: (loc: SelectedMapLocation) => void;
}

const BIRPARA_CENTER: google.maps.LatLngLiteral = {
  lat: 26.7176,
  lng: 89.1322,
};

const SEARCH_OPTIONS: Partial<google.maps.places.AutocompleteRequest> = {
  includedRegionCodes: ['in'],
  locationBias: {
    center: BIRPARA_CENTER,
    radius: 50000,
  },
};

export const LocationMapModal: React.FC<LocationMapModalProps> = ({
  isOpen,
  initialLocation,
  onClose,
  onConfirmLocation,
}) => {
  const isApiLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();
  const map = useMap('booking-location-map');
  const placesLib = useMapsLibrary('places');
  const geocodingLib = useMapsLibrary('geocoding');

  const [pinPosition, setPinPosition] = useState<google.maps.LatLngLiteral>(
    initialLocation ? { lat: initialLocation.lat, lng: initialLocation.lng } : BIRPARA_CENTER
  );
  const [resolvedAddress, setResolvedAddress] = useState<string>(
    initialLocation?.address || 'Birpara, West Bengal 735204, India'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const { suggestions, isLoading: isSearching, error: searchError, resetSession } =
    useAutocompleteSuggestions(searchQuery, SEARCH_OPTIONS);

  useEffect(() => {
    if (!isOpen) return;
    if (initialLocation) {
      setPinPosition({ lat: initialLocation.lat, lng: initialLocation.lng });
      setResolvedAddress(initialLocation.address);
    }
  }, [isOpen, initialLocation]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const reverseGeocodeCoords = useCallback(
    async (coords: google.maps.LatLngLiteral) => {
      setPinPosition(coords);
      setGeoError(null);

      if (!geocodingLib) {
        setResolvedAddress(`Pinned location (${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)})`);
        return;
      }

      setIsGeocoding(true);
      try {
        const geocoder = new geocodingLib.Geocoder();
        const { results } = await geocoder.geocode({ location: coords });
        if (results && results.length > 0 && results[0].formatted_address) {
          setResolvedAddress(results[0].formatted_address);
        } else {
          setResolvedAddress(`Pinned location (${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)})`);
        }
      } catch (err: unknown) {
        if (isMapsQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setResolvedAddress(`Pinned location (${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)})`);
        setGeoError('Could not resolve street address for this pin. Coordinates are saved.');
      } finally {
        setIsGeocoding(false);
      }
    },
    [geocodingLib]
  );

  const handleMapClick = useCallback(
    (ev: MapMouseEvent) => {
      const coords = ev.detail.latLng;
      if (!coords) return;
      void reverseGeocodeCoords(coords);
    },
    [reverseGeocodeCoords]
  );

  const handleMarkerDragEnd = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (!e.latLng) return;
      const coords = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      void reverseGeocodeCoords(coords);
    },
    [reverseGeocodeCoords]
  );

  const handleSelectSuggestion = async (
    suggestion: google.maps.places.AutocompleteSuggestion
  ) => {
    if (!placesLib || !suggestion.placePrediction) return;

    const place = suggestion.placePrediction.toPlace();
    try {
      await place.fetchFields({
        fields: ['displayName', 'formattedAddress', 'location'],
      });
      resetSession();
      setSearchQuery('');

      if (place.location) {
        const coords = {
          lat: place.location.lat(),
          lng: place.location.lng(),
        };
        setPinPosition(coords);
        map?.panTo(coords);
        map?.setZoom(16);
      }

      const label =
        place.formattedAddress ||
        place.displayName ||
        suggestion.placePrediction.text.text;
      setResolvedAddress(label);
      setGeoError(null);
    } catch (err: unknown) {
      if (isMapsQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setGeoError('Unable to fetch place details. Please click directly on the map.');
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        map?.panTo(coords);
        map?.setZoom(16);
        setIsLocating(false);
        void reverseGeocodeCoords(coords);
      },
      () => {
        setIsLocating(false);
        setGeoError('Location permission denied. Please search or click on the map to set your pin.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  if (!isOpen) return null;

  const hasAuthFailure =
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="map-picker-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl border-2 border-[#D4AF37] bg-white p-5 sm:p-6 text-[#1C1608] shadow-[0_20px_50px_rgba(212,175,55,0.28)] space-y-4"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F5C518] to-[#D4AF37] text-[#1C1608]">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <h3 id="map-picker-title" className="font-serif text-lg sm:text-xl font-bold text-[#1C1608]">
                Select Location on Map
              </h3>
              <p className="text-xs text-[#4A4230]">
                Search an address, use your current location, or tap anywhere on the map to place the pin.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Map Picker"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#FFFDF5] text-[#4A4230] hover:border-[#B8860B] hover:text-[#1C1608] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Bar & Current Location */}
        <div className="flex flex-col sm:flex-row gap-2.5 relative">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#B8860B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search neighborhood, street, or landmark..."
              aria-label="Search for a location on the map"
              className="w-full rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF7] pl-10 pr-4 py-2.5 text-sm text-[#1C1608] placeholder:text-[#4A4230]/50 focus:border-[#B8860B] focus:bg-white focus:outline-none"
            />

            {suggestions.length > 0 && (
              <ul className="absolute left-0 right-0 top-full mt-1.5 z-20 max-h-52 overflow-y-auto rounded-xl border border-[#D4AF37]/50 bg-white shadow-lg divide-y divide-[#D4AF37]/15">
                {suggestions.map((suggestion) => {
                  const pred = suggestion.placePrediction;
                  if (!pred) return null;
                  return (
                    <li key={pred.placeId || pred.text.text}>
                      <button
                        type="button"
                        onClick={() => void handleSelectSuggestion(suggestion)}
                        className="w-full px-4 py-2.5 text-left text-xs sm:text-sm text-[#1C1608] hover:bg-[#FFFDF5] transition-colors cursor-pointer flex items-start gap-2"
                      >
                        <MapPin className="h-4 w-4 text-[#B8860B] shrink-0 mt-0.5" />
                        <span>{pred.text.text}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={isLocating}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#D4AF37] bg-[#FFFDF5] px-4 py-2.5 text-xs font-bold text-[#1C1608] hover:bg-[#FEF9E7] transition-colors cursor-pointer disabled:opacity-60"
          >
            <LocateFixed className="h-4 w-4 text-[#B8860B]" />
            <span>{isLocating ? 'Locating...' : 'Use Current Location'}</span>
          </button>
        </div>

        {(isSearching || searchError || geoError) && (
          <div className="text-xs">
            {isSearching && <p className="text-[#B8860B]">Searching places...</p>}
            {searchError && <p className="text-red-600">Place search unavailable. Please click directly on the map.</p>}
            {geoError && <p className="text-amber-700">{geoError}</p>}
          </div>
        )}

        {/* Interactive Map Container with explicit height (CF2) */}
        <div className="relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-xl border border-[#D4AF37]/50 bg-[#FFFDF5]">
          {hasAuthFailure ? (
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-[#4A4230]">
              Interactive map could not be loaded right now. You can close this window and type your location directly in the form.
            </div>
          ) : !isApiLoaded ? (
            <div className="flex h-full items-center justify-center p-6 text-sm font-medium text-[#B8860B]">
              Loading interactive map...
            </div>
          ) : (
            <GoogleMap
              id="booking-location-map"
              mapId="DEMO_MAP_ID"
              defaultCenter={pinPosition}
              defaultZoom={14}
              gestureHandling="greedy"
              streetViewControl={false}
              mapTypeControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              onClick={handleMapClick}
              style={{ width: '100%', height: '100%' }}
            >
              <AdvancedMarker
                position={pinPosition}
                draggable={true}
                onDragEnd={handleMarkerDragEnd}
                title="Selected Booking Location"
              >
                <Pin background="#D4AF37" borderColor="#1C1608" glyphColor="#1C1608" />
              </AdvancedMarker>
            </GoogleMap>
          )}
        </div>

        {/* Selected Address Preview & Confirm Action */}
        <div className="rounded-xl border border-[#D4AF37]/40 bg-[#FFFDF5] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B]">
              Selected Location {isGeocoding ? '· Resolving address...' : ''}
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#1C1608] truncate">
              {resolvedAddress}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onConfirmLocation({
                address: resolvedAddress,
                lat: pinPosition.lat,
                lng: pinPosition.lng,
              });
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#F5C518] via-[#E5B82E] to-[#D4AF37] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#1C1608] hover:brightness-105 transition-all cursor-pointer shrink-0"
          >
            <Check className="h-4 w-4" />
            <span>Confirm Location</span>
          </button>
        </div>
      </div>
    </div>
  );
};
