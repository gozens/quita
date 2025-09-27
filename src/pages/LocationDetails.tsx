import React from "react";
import { Link } from "@inertiajs/react";
import DefaultLayout from "../layouts/Default";
import { getLocationById } from "../api/locations";

interface LocationDetailsProps {
  locationId: string;
}

const LocationDetails: React.FC<LocationDetailsProps> = ({ locationId }) => {
  const location = getLocationById(locationId);

  if (!location) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-gray-600">
          <h1 className="text-4xl font-bold font-serif text-quita-brown mb-4">
            Localité non trouvée
          </h1>
          <p>La localité que vous cherchez n'existe pas ou a été supprimée.</p>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="relative min-h-screen bg-gradient-to-br from-quita-sand/60 via-white/80 to-quita-ochre/30 pb-16">
        <div className="container mx-auto px-4 py-12 max-w-7xl">
          <div className="relative z-10 flex flex-col md:flex-row gap-10 mb-12 bg-white/90 rounded-3xl shadow-2xl p-10 backdrop-blur-md">
            {/* Infos principales */}
            <div className="flex-1 flex flex-col justify-center">
              <h1 className="text-5xl md:text-6xl font-bold font-serif text-quita-ochre mb-4 leading-tight drop-shadow-lg">
                {location.name}
              </h1>
              <span className="inline-block bg-quita-ochre text-white text-base font-semibold px-5 py-2 rounded-full mb-4 shadow-tour-card">
                {location.type.charAt(0).toUpperCase() + location.type.slice(1)}
              </span>
              {location.population && (
                <div className="mb-4 text-quita-brown text-lg">
                  <span className="font-semibold">Population :</span>{" "}
                  {location.population}
                </div>
              )}
              <p className="text-lg text-quita-brown/90 font-sans leading-relaxed mb-4">
                {location.description}
              </p>
              {location.quote && (
                <blockquote className="italic text-quita-ochre border-l-4 border-quita-ochre pl-4 mb-4 bg-quita-sand/40 rounded-xl py-2">
                  « {location.quote} »
                </blockquote>
              )}
              {location.points_of_interest &&
                location.points_of_interest.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-quita-ochre mb-2">
                      Points d'intérêt :
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {location.points_of_interest.map((poi) => (
                        <span
                          key={poi}
                          className="bg-quita-sand text-quita-brown px-4 py-2 rounded-full text-sm font-semibold shadow-tour-card"
                        >
                          {poi}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              {location.events && location.events.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-quita-ochre mb-2">
                    Événements majeurs :
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {location.events.map((event) => (
                      <span
                        key={event}
                        className="bg-quita-ochre/20 text-quita-brown px-4 py-2 rounded-full text-sm font-semibold shadow-tour-card"
                      >
                        {event}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* Image principale + galerie */}
            <div className="flex-1 flex flex-col gap-4">
              <img
                src={location.image_url}
                alt={`Vue de ${location.name}`}
                className="w-full h-80 md:h-full object-cover rounded-2xl shadow-tour-strong border-4 border-quita-ochre/30 mb-2 transition-transform duration-300 hover:scale-105"
              />
              {location.gallery && location.gallery.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                  {location.gallery.map((img, idx) => (
                    <img
                      key={img + idx}
                      src={img}
                      alt={`Galerie ${location.name} ${idx + 1}`}
                      className="w-full h-28 object-cover rounded-xl shadow-tour-card border border-quita-sand/40 hover:scale-105 transition-transform duration-200"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
          {/* Bouton de retour */}
          <div className="text-center mt-10">
            <Link
              href="/locations"
              className="inline-block py-4 px-10 bg-quita-ochre text-white text-lg font-bold rounded-full shadow-tour-card hover:bg-quita-brown transition duration-300 focus:outline-none focus:ring-2 focus:ring-quita-ochre"
              aria-label="Retour à la liste des localités"
            >
              ← Retour à la liste
            </Link>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default LocationDetails;
