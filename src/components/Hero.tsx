import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
          John Doe
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8">
          Web Developer & Designer
        </p>
        <Button size="lg" asChild>
          <a href="#projects" className="inline-flex items-center gap-2">
            View My Work
            <ArrowDown className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  );
};

export default Hero;