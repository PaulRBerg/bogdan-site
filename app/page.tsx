import { Leaf } from "lucide-react";
import { BananaCard } from "@/ui/BananaCard";
import { BananaLogo } from "@/ui/BananaLogo";
import { BANANAS } from "@/lib/bananas";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-amber-50">
      {/* Header */}
      <header className="flex flex-col items-center gap-4 px-8 pt-16 pb-12">
        <BananaLogo />
        <h1 className="font-bold text-4xl text-yellow-900">Lumea Bananelor</h1>
        <p className="text-amber-700 text-lg">
          Descoperă cele mai interesante tipuri de banane din lume
        </p>
      </header>

      {/* Main */}
      <main className="px-8 pb-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {BANANAS.map((banana) => (
            <BananaCard key={banana.name} banana={banana} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="flex flex-col items-center gap-4 px-8 pb-16">
        <div className="flex items-center gap-2 text-amber-600">
          <Leaf className="h-5 w-5" />
          <span>Bananele sunt tehnic ierburi, nu copaci!</span>
          <Leaf className="h-5 w-5" />
        </div>
      </footer>
    </div>
  );
}
