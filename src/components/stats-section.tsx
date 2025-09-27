import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Users, BookOpen, Brain } from "lucide-react";

export function StatsSection() {
  const stats = [
    {
      icon: MapPin,
      value: "31",
      label: "Régions ivoiriennes",
      description: "À travers la Côte d'Ivoire",
    },
    {
      icon: BookOpen,
      value: "150+",
      label: "Articles publiés",
      description: "Histoires locales et culturelles",
    },
    {
      icon: Users,
      value: "50+",
      label: "Personnalités",
      description: "Figures emblématiques du pays",
    },
    {
      icon: Brain,
      value: "25",
      label: "Quiz disponibles",
      description: "Testez vos connaissances sur la Côte d'Ivoire",
    },
  ];

  return (
    <section className="bg-quita-sand/40 py-16 sm:py-24 animate-fade-in">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold font-serif tracking-tight text-quita-brown sm:text-4xl">
            Une plateforme riche en contenu ivoirien
          </h2>
          <p className="mt-4 text-lg text-quita-brown/80 font-sans">
            Explorez notre collection grandissante d'histoires, personnalités et
            quiz sur la Côte d'Ivoire.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center transition-all hover:shadow-tour-strong shadow-tour-card animate-fade-in"
            >
              <CardContent className="p-6">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-quita-ochre/10">
                  <stat.icon className="h-6 w-6 text-quita-ochre" />
                </div>
                <div className="text-3xl font-bold text-quita-brown">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-quita-brown">
                  {stat.label}
                </div>
                <div className="text-xs text-quita-brown/70">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
