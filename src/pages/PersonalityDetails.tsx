// src/pages/PersonalityDetails.tsx

import React from "react";
import { Link } from "@inertiajs/react";
import DefaultLayout from "../layouts/Default";
import { getPersonalityById } from "../api/personalities";

interface PersonalityDetailsProps {
  personalityId: string;
}

const PersonalityDetails: React.FC<PersonalityDetailsProps> = ({
  personalityId = "alpha-blondy",
}) => {
  const personality = getPersonalityById(personalityId);

  // Gère le cas où la personnalité n'est pas trouvée
  if (!personality) {
    return (
      <DefaultLayout>
        <div className="container mx-auto p-8 text-center text-gray-600">
          <h1 className="text-4xl font-bold font-serif text-quita-brown mb-4">
            Personnalité non trouvée
          </h1>
          <p>
            La personnalité que vous cherchez n'existe pas ou a été supprimée.
          </p>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="w-full mt-4 mx-auto px-8 max-w-7xl">
        <div className="relative mb-8 rounded-xl shadow-lg overflow-hidden">
          <img
            src={personality.image_url}
            alt={`Portrait de ${personality.name}`}
            className="w-full h-96 object-cover"
          />
        </div>

        <div className="bg-white p-8 rounded-lg shadow-xl">
          <h1 className="text-5xl md:text-6xl font-bold font-serif text-quita-ochre mb-2">
            {personality.name}
          </h1>
          <p className="text-xl text-gray-700 font-semibold italic mb-6">
            {personality.profession}
          </p>
          <div className="prose lg:prose-xl text-gray-700 font-sans leading-relaxed text-lg">
            <p>{personality.bio}</p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/personalities"
              className="inline-block py-3 px-8 bg-quita-ochre text-white font-bold rounded-full text-md hover:bg-opacity-90 transition duration-300"
            >
              Retour à la liste
            </Link>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default PersonalityDetails;
