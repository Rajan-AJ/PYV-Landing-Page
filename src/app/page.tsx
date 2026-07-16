import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import PackageHighlights from "@/components/PackageHighlights";
import WhyPickYourVacay from "@/components/WhyPickYourVacay";
import PerfectFor from "@/components/PerfectFor";
import DestinationHighlights from "@/components/DestinationHighlights";
import Itinerary from "@/components/Itinerary";
import Hotels from "@/components/Hotels";
import InclusionsExclusions from "@/components/InclusionsExclusions";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import LeadForm from "@/components/LeadForm";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <PackageHighlights />
      <WhyPickYourVacay />
      <PerfectFor />
      <DestinationHighlights />
      <Itinerary />
      <Hotels />
      <InclusionsExclusions />
      <Testimonials />
      <FAQ />
      <LeadForm />
      <FinalCTA />
    </>
  );
}
