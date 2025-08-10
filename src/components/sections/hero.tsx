import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative bg-card pt-20 md:pt-32 lg:pt-40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 md:gap-8 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl font-headline font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Excellence in Dentistry,
              <span className="block text-primary">Personalized For You</span>
            </h1>
            <p className="max-w-xl mx-auto md:mx-0 text-lg text-muted-foreground md:text-xl">
              Welcome to Dental Dynamics, where we combine advanced technology with a gentle touch to provide comprehensive dental care for your entire family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="#contact">Book Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#services">Our Services</Link>
              </Button>
            </div>
          </div>
          <div className="mt-8 md:mt-0">
            <Image
              src="https://placehold.co/800x800.png"
              alt="Happy patient smiling"
              width={800}
              height={800}
              className="mx-auto rounded-lg shadow-2xl"
              data-ai-hint="smiling patient dentist"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
