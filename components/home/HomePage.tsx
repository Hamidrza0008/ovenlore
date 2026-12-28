import React from "react";
import HeroSection from "./HeroSection";
import BestsellersSection from "./BestsellersSection";
import CategoriesSection from "./CategoriesSection";
import CustomStudioBanner from "./CustomStudioBanner";
import TrustAndReviews from "./TrustAndReviews";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BestsellersSection />
      <CategoriesSection />
      <CustomStudioBanner />
      <TrustAndReviews />
    </>
  );
}
