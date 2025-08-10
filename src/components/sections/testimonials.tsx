import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah L.",
    initials: "SL",
    quote: "The best dental experience I've ever had. The staff is incredibly friendly and professional. I felt comfortable and well-cared for from start to finish. My teeth have never looked better!",
  },
  {
    name: "Michael B.",
    initials: "MB",
    quote: "I used to be terrified of the dentist, but Dental Dynamics changed that. They are so gentle and explain everything clearly. I highly recommend them to anyone looking for a new dentist.",
  },
  {
    name: "Jessica P.",
    initials: "JP",
    quote: "I brought my whole family here and everyone had a great experience. They are wonderful with kids and make going to the dentist a positive event. The office is modern and clean.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
            Testimonials
          </div>
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
            What Our Patients Say
          </h2>
          <p className="mx-auto max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are proud of the relationships we build with our patients. Here's what some of them have to say about their experience with us.
          </p>
        </div>
        <div className="mx-auto max-w-4xl pt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <Card className="bg-background">
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <blockquote className="text-xl italic text-foreground mb-6">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage
                            src={`https://placehold.co/40x40.png?text=${testimonial.initials}`}
                            alt={testimonial.name}
                          />
                          <AvatarFallback>{testimonial.initials}</AvatarFallback>
                        </Avatar>
                        <cite className="font-semibold not-italic">{testimonial.name}</cite>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
