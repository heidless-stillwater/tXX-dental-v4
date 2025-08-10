import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
              About Dental Dynamics
            </h2>
            <p className="text-lg text-muted-foreground">
              At Dental Dynamics, we are dedicated to providing the highest quality of dental care in a comfortable and welcoming environment. Our experienced team uses the latest technology to ensure your visits are efficient and your results are outstanding.
            </p>
            <p className="text-lg text-muted-foreground">
              We believe in a patient-first approach, taking the time to understand your unique needs and goals. From routine check-ups to complex restorative work, we are your partners in maintaining a lifetime of healthy smiles.
            </p>
          </div>
          <div>
            <Image
              src="https://placehold.co/800x600.png"
              alt="Dental office interior"
              width={800}
              height={600}
              className="rounded-lg shadow-lg"
              data-ai-hint="dental office interior"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
