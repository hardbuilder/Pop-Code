import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/icons";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4 text-center overflow-hidden">
      <div className="relative mb-8">
        <div className="absolute -inset-4 bg-primary/30 rounded-full blur-2xl animate-pulse-slow"></div>
        <div className="absolute -inset-8 bg-secondary/30 rounded-full blur-3xl animate-pulse-slower animation-delay-300"></div>

        <div className="relative w-48 h-48 bg-white/10 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
          <div className="w-36 h-36 bg-secondary/20 rounded-full flex items-center justify-center shadow-inner">
             <div className="w-24 h-24 bg-accent/30 rounded-full flex items-center justify-center">
                <Logo className="w-16 h-16 text-primary animate-bounce"/>
             </div>
          </div>
        </div>
      </div>
      
      <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 font-headline">
        Pop Code
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-lg">
        Pop your first code bubble and learn logic, not just syntax.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button asChild size="lg" className="rounded-full shadow-lg transition-transform transform hover:scale-105">
          <Link href="/signup">
            Get Started <ArrowRight className="ml-2" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg transition-transform transform hover:scale-105 text-secondary-foreground">
          <Link href="/login">Login</Link>
        </Button>
      </div>
    </div>
  );
}
