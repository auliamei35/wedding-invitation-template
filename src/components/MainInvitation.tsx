import { motion } from "motion/react";
import HeroSection from "./HeroSection";
import CountdownSection from "./CountdownSection";
import ProfileSection from "./ProfileSection";
import DetailsSection from "./DetailsSection";
import GallerySection from "./GallerySection";
import TimelineSection from "./TimelineSection";
import RsvpSection from "./RsvpSection";
import GiftSection from "./GiftSection";
import ClosingSection from "./ClosingSection";
import FallingPetals from "./FallingPetals";

export default function MainInvitation() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative w-full overflow-x-hidden min-h-screen bg-bg"
    >
      {/* Background Batik Motif layer under everything */}
      <div className="absolute inset-0 batik-pattern-bg pointer-events-none opacity-[0.03] mix-blend-multiply z-0"></div>

      {/* Floating flower petals raining continuously down the layout */}
      <FallingPetals />

      <div className="relative z-10 w-full">
        {/* Mount sections sequentially for high structural integrity */}
        <HeroSection />
        <CountdownSection />
        <ProfileSection />
        <DetailsSection />
        <GallerySection />
        <TimelineSection />
        <RsvpSection />
        <GiftSection />
        <ClosingSection />
      </div>
    </motion.div>
  );
}
