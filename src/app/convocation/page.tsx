import AboutSection from "@/components/convocation/home/AboutSection";
import ConvocationEventsSection from "@/components/convocation/home/ConvocationEventsSection";
import ConvocationVideoSection from "@/components/convocation/home/ConvocationVideoSection";
import ConvocationHeroBanner from "@/components/convocation/home/HeroBanner/HeroBanner";
import ExperienceSection from "@/components/convocation/home/ExperienceSection";
import GallerySection from "@/components/convocation/home/ConvocationGallerySection";
import SocialWallSection from "@/components/convocation/home/SocialWallSection";
import ReactParserDynamic from "@/components/common/reactParser/ReactParserDynamic";
import apiFetch from "@/lib/api";
import "@/styles/convocation/convocation-style.css";
import "@/styles/convocation/convocation-home.css";

export default async function ConvocationPage() {
  const { data, error } = await apiFetch(`modular/convocation`);
  const combinedHtml = Object.values(data?.data?.cms ?? {}).join("");

  const modularData = data?.data?.modular

  return (
    <>
      {/* <ConvocationHeroBanner /> */}
      {/* <AboutSection />
      <ConvocationEventsSection />
      <ExperienceSection /> */}
      {/* <ConvocationVideoSection />
      <SocialWallSection />
      <GallerySection /> */}
      <ReactParserDynamic
              html={combinedHtml}
              data={data} 
            />
    </>
  );
}
