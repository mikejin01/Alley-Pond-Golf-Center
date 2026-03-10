import HeroSection from "@/components/HeroSection";
import VisionSection from "@/components/VisionSection";
import FullBleedImage from "@/components/FullBleedImage";
import TextSection from "@/components/TextSection";
import BottomNav from "@/components/BottomNav";
import FooterInfo from "@/components/FooterInfo";
import courseAerial from "@/assets/course-aerial.jpg";
import clubDetail from "@/assets/club-detail.jpg";
import lounge from "@/assets/lounge.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      <VisionSection />

      <div id="bays">
        <FullBleedImage
          src={courseAerial}
          alt="Aerial view of golf course at golden hour"
          label="Courses"
          title="North Ground"
          meta="Par 71 · 6,420 yards"
        />
      </div>

      <TextSection
        eyebrow="The Bays"
        heading="Focused on tradition"
        body="Tradition is treated as a working standard. Decisions are made with reference to what has proven durable over time."
      />

      <div id="lessons">
        <FullBleedImage
          src={clubDetail}
          alt="Close-up of golf club and ball in dramatic lighting"
          label="Lessons"
          title="Private Coaching"
          meta="PGA-certified instructors · All levels"
        />
      </div>

      <TextSection
        eyebrow="Events"
        heading="Where the game meets the night"
        body="Corporate gatherings, private tournaments, and social evenings. The lounge stays open long after the last swing."
      />

      <div id="events">
        <FullBleedImage
          src={lounge}
          alt="Modern bar lounge with golf simulators"
          label="The Lounge"
          title="After Hours"
          meta="Full bar · Private hire available"
        />
      </div>

      {/* Spacer before footer */}
      <div className="py-16" />

      <FooterInfo />
      <BottomNav />
    </div>
  );
};

export default Index;
