import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Products } from "@/components/site/Products";
import { Industries } from "@/components/site/Industries";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { Loader } from "@/components/site/Loader";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sareet Enterprises — Trusted Industrial Chemical Solutions" },
      {
        name: "description",
        content:
          "Sareet Enterprises is a trusted Pan-India supplier of industrial chemicals, solvents, acids, water treatment & specialty chemicals.",
      },
      { property: "og:title", content: "Sareet Enterprises — Industrial Chemical Solutions" },
      {
        property: "og:description",
        content:
          "High-quality industrial chemicals and bulk solutions delivered across India with reliability and excellence.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <Industries />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
