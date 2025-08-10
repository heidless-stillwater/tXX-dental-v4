import Link from "next/link";
import { Facebook, Twitter, Linkedin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/logo";

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="#" className="flex items-center gap-2">
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">Dental Dynamics</span>
            </Link>
            <p className="text-muted-foreground">
              Your partner in achieving a healthy, beautiful smile.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-headline font-semibold text-lg">About Us</h3>
            <div className="grid gap-2 text-muted-foreground">
              <Link href="#about" className="hover:text-primary">Our Story</Link>
              <Link href="#services" className="hover:text-primary">Services</Link>
              <Link href="#testimonials" className="hover:text-primary">Testimonials</Link>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-headline font-semibold text-lg">Contact & Legal</h3>
            <div className="grid gap-2 text-muted-foreground">
              <a href="mailto:test@test.com" className="hover:text-primary">test@test.com</a>
              <a href="tel:1234567890" className="hover:text-primary">1234 567 890</a>
              <p>Woodberry Down, London N4 2TG</p>
              <Link href="#" className="hover:text-primary">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary">Terms of Service</Link>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-headline font-semibold text-lg">Stay Updated</h3>
            <p className="text-muted-foreground">Subscribe to our newsletter for the latest tips.</p>
            <div className="flex gap-2">
              <Input type="email" placeholder="Enter your email" />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Dental Dynamics. All rights reserved.
          </p>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            {socialLinks.map((link) => (
              <Link href={link.href} key={link.label} aria-label={link.label}>
                <link.icon className="h-6 w-6 text-muted-foreground hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
