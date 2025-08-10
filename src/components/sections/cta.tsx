import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section
      id="cta"
      className="container mx-auto px-4 md:px-6 py-16 md:py-24"
    >
      <div className="bg-primary text-primary-foreground">
        <div className="py-12 px-6 rounded-lg">
          <div className="flex flex-col items-center justify-center space-y-6 text-center">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Ready for a Brighter Smile?
            </h2>
            <p className="max-w-3xl text-lg text-primary-foreground/80">
              Your journey to perfect dental health starts here. Schedule your
              consultation today and let us take care of your smile.
            </p>
            <Button
              asChild
              size="lg"
              className="text-lg bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link href="#contact">Book an Appointment</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
