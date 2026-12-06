import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LangProvider } from "@/context/LangContext";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Courses } from "@/components/site/Courses";
import { WhyUs, NewBatch, Results, Faculty, Testimonials } from "@/components/site/Middle";
import { Faq, Contact, Footer, WhatsAppFab } from "@/components/site/Bottom";

const TITLE = "Career Point Basti | Best Coaching for TET, SSC, UP Police, Bank, Railway";
const DESC = "Career Point (कैरियर प्वाइंट), Basti — government exam coaching for TET, Super TET, UP Police, UP-SI, SSC, UPSSSC, Bank, Railway, VDO & Lekhpal. New batch started.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  additionalType: "LocalBusiness",
  name: "Career Point, Basti",
  slogan: "The Place to Win Race...",
  telephone: ["+919411816611", "+916307656291", "+916391878390"],
  address: { "@type": "PostalAddress", streetAddress: "Near Primary School, Katra Pani Tanki", addressLocality: "Basti", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  const [course, setCourse] = useState("");
  const enquire = (id: string) => {
    setCourse(id);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <LangProvider>
      <Navbar />
      <main>
        <Hero />
        <Courses onEnquire={enquire} />
        <WhyUs />
        <NewBatch />
        <Results />
        <Faculty />
        <Testimonials />
        <Faq />
        <Contact course={course} setCourse={setCourse} />
      </main>
      <Footer />
      <WhatsAppFab />
    </LangProvider>
  );
}
