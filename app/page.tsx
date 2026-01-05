import BlogTitle from "@/components/BlogTitle";
import QuoteSection from "@/components/QuoteSection";
import WeeklySection from "@/components/WeeklySection";

export default function Home() {
  return (  
      <div className="bg-white">
        <BlogTitle></BlogTitle>
        <WeeklySection></WeeklySection>
        <QuoteSection></QuoteSection>
      </div>
  );
}
