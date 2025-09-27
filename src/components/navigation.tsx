import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Link } from "@inertiajs/react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import { Search, Menu, MapPin, Users, BookOpen, Brain } from "lucide-react";
import { useRegions } from "../services/useRegions";
import { useCities } from "../services/useCities";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: allRegions, loading, error } = useRegions();
  const {
    data: allCities,
    loading: citiesLoading,
    error: citiesError,
  } = useCities();

  if (loading || citiesLoading) {
    return (
      <div className="container mx-auto p-8 text-center text-gray-600">
        <h1 className="text-2xl font-bold font-serif text-quita-brown mb-4">
          Chargement des localités...
        </h1>
      </div>
    );
  }
  if (error || citiesError) {
    return (
      <div className="container mx-auto p-8 text-center text-red-600">
        <h1 className="text-2xl font-bold font-serif mb-4">
          Erreur lors du chargement des localités
        </h1>
        <p>{error}</p>
      </div>
    );
  }
  return (
    <header className="flex justify-center sticky top-0 z-50 w-full border-b bg-quita-beige backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-7xl flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <MapPin className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-primary">Quita</span>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Régions</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[400px] gap-3 p-4">
                  {allRegions.map((region) => (
                    <NavigationMenuLink key={region.id} asChild>
                      <Link
                        href={`/regions/${region.id}`}
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="text-sm font-medium leading-none">
                          {region.name}
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Villes</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[400px] gap-3 p-4">
                  {allCities.map((city) => (
                    <NavigationMenuLink key={city.id} asChild>
                      <Link
                        href={`/cities/${city.id}`}
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="text-sm font-medium leading-none">
                          {city.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {city.population.toLocaleString()} habitants
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link href="/news">
                <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  Articles
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link href="/quizzes">
                <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  Quiz
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link href="/personalities">
                <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  Personnalités
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Search Bar */}
        <div className="hidden md:flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher..."
              className="pl-8 w-[200px] lg:w-[300px]"
            />
          </div>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/articles"
                className="flex items-center space-x-2 text-lg font-medium"
                onClick={() => setIsOpen(false)}
              >
                <BookOpen className="h-5 w-5" />
                <span>Articles</span>
              </Link>
              <Link
                href="/quiz"
                className="flex items-center space-x-2 text-lg font-medium"
                onClick={() => setIsOpen(false)}
              >
                <Brain className="h-5 w-5" />
                <span>Quiz</span>
              </Link>
              <Link
                href="/personalities"
                className="flex items-center space-x-2 text-lg font-medium"
                onClick={() => setIsOpen(false)}
              >
                <Users className="h-5 w-5" />
                <span>Personnalités</span>
              </Link>
              <div className="pt-4">
                <Input placeholder="Rechercher..." />
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export default Navigation;
