import type { ReactNode } from "react";
import Footer from "./Footer";
import Navigation from "../components/navigation";

interface DefaultLayoutProps {
  children: ReactNode;
}

const DefaultLayout = ({ children }: DefaultLayoutProps) => {
  return (
    <div className="relative min-h-screen flex flex-col font-sans text-quita-brown">
      {/* Effet de lumière décoratif */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-0 w-1/2 h-1/3 bg-quita-ochre/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-1/3 h-1/4 bg-quita-brown/10 blur-2xl rounded-full" />
      </div>
      <Navigation />
      {/* <main className="flex-grow max-w-7xl mx-auto px-2 sm:px-6 py-6 sm:py-10 animate-fade-in rounded-2xl shadow-tour-card backdrop-blur-md"> */}
      <main className="flex-grow max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-5 animate-fade-in rounded-2xl backdrop-blur-md">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default DefaultLayout;
