import { Button } from "../components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "@inertiajs/react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-quita-beige via-quita-sand to-quita-ochre animate-fade-in">
      <div className="container px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex items-center space-x-2 rounded-full bg-quita-ochre/10 px-4 py-2 text-sm font-medium text-quita-ochre shadow-tour-card">
              <MapPin className="h-4 w-4" />
              <span>Découvrez la Côte d'Ivoire</span>
            </div>
          </div>

          <h1 className="mb-6 text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-quita-brown text-balance drop-shadow-md animate-slide-up">
            Explorez la richesse de nos
            <span className="text-quita-ochre"> territoires</span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg md:text-xl text-quita-brown/80 font-sans text-pretty">
            Plongez dans l'histoire des régions ivoiriennes, découvrez les
            personnalités qui ont marqué le pays, et testez vos connaissances
            avec nos quiz interactifs.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="text-base bg-quita-ochre text-white rounded-full shadow-tour-card hover:bg-quita-brown/90 transition"
            >
              <Link href="/articles">
                Découvrir les articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-base border-quita-ochre text-quita-ochre bg-transparent rounded-full shadow-tour-card"
            >
              <Link href="/quiz">Tester mes connaissances</Link>
            </Button>
          </div>
        </div>
      </div>
      {/* Decorative elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-32 h-80 w-80 rounded-full bg-quita-ochre/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-quita-brown/10 blur-3xl" />
      </div>
    </section>
  );
}
