import {
  Bone,
  HeartPulse,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Smile,
    title: "General Dentistry",
    description: "Comprehensive care including check-ups, cleanings, and fillings to maintain your oral health.",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    description: "Enhance your smile with our cosmetic services, including teeth whitening, veneers, and bonding.",
  },
  {
    icon: Users,
    title: "Family Dentistry",
    description: "Gentle and friendly dental care for patients of all ages, from children to seniors.",
  },
  {
    icon: Bone,
    title: "Dental Implants",
    description: "Permanent, natural-looking solutions for missing teeth that restore function and appearance.",
  },
  {
    icon: ShieldCheck,
    title: "Preventative Care",
    description: "Proactive treatments like sealants and fluoride applications to prevent decay and gum disease.",
  },
  {
    icon: HeartPulse,
    title: "Emergency Care",
    description: "Prompt and compassionate care for dental emergencies such as toothaches, chips, or accidents.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
            Our Services
          </div>
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
            Comprehensive Dental Care
          </h2>
          <p className="mx-auto max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We offer a wide range of services to meet all your dental needs.
            Our team is committed to providing personalized care to help you
            achieve and maintain a healthy smile.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="flex flex-col items-center text-center p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="p-0">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  <service.icon className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-2">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
