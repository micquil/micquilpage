// src/components/About.tsx
"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

const About = () => {
  const skills = [
    "JavaScript",
    "TypeScript", 
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "UI/UX Design",
    "Tailwind CSS"
  ];

  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Card className="overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                <span className="text-muted-foreground">Your Photo Here</span>
                {/* Replace with actual image:
                <Image
                  src="/your-photo.jpg"
                  alt="Profile"
                  fill
                  className="object-cover"
                />
                */}
              </div>
            </Card>
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                I'm a passionate web developer with 5+ years of experience creating 
                beautiful and functional websites. I specialize in modern web 
                technologies and love turning ideas into digital reality.
              </p>
              <p>
                When I'm not coding, you can find me exploring new design trends, 
                contributing to open source projects, or enjoying a good cup of 
                coffee while planning my next creative venture.
              </p>
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

