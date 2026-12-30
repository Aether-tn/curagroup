
import { Hero } from "@/components/sections/hero/hero";
import { Services } from "@/components/sections/services/services";
import { Process } from "@/components/sections/process/process";
import { About } from "@/components/sections/about/about";
import { Testimonials } from "@/components/sections/testimonials/testimonials";
import { Contact } from "@/components/sections/contact/contact";
import { FAQ } from "@/components/sections/faq/faq";
import { Footer } from "@/components/sections/footer/footer";

export default function Home() {
  return (
    <main id="top" >
      <Hero />
      <Services />
      <Process />
      <About />
      <Testimonials />
      <Contact />
      <FAQ />
      <Footer />
    </main >
  );
}
