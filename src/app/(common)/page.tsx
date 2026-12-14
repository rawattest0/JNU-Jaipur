import HomeAlumni from "@/components/homepage/alumni/Alumni";
import HomeBanner from "@/components/homepage/banner/Banner";
import Experience from "@/components/homepage/experience/Experience";
import FAQs from "@/components/homepage/faqs/FAQs";
import Happenings from "@/components/homepage/happenings/Happenings";
import HomePlacement from "@/components/homepage/placement/Placement";
import HomeResearch from "@/components/homepage/research/Research";
import HomeSocial from "@/components/homepage/social/Social";
import HomeStats from "@/components/homepage/Stats/Stats";
import StudyJNU from "@/components/homepage/studyJNU/StudyJNU";
import WhyChoose from "@/components/homepage/whyChoose/WhyChoose";
import apiFetch from "@/lib/api";
import { cache } from "react";

export const dynamic = "force-dynamic";

const getHomeData = cache(async () => {
  return await apiFetch(`home-page`);
})

export default async function Home() {
  const { data, error } = await getHomeData();

  if (!data) {
    return <div className="min-h-[100vh] flex items-center justify-center">
      <h1 className="md:!text-[5rem] !text-[2rem] md:!font-bold !font-normal">Something wrong...</h1>
    </div>
  }

  const {banner, rank_section, program, why_choose_us, collaboration, placements, research, experience_the_university, alumni, happenings, social_wall, f_a_q} = data?.data;
  const {placements:modularPlacements, research:modularResearch, ['news-events']:modularNewsEvents, ['social-wall']:modularSocialWall, faqs:modularFAQ, degree:modularPrograms, alumni:modularAlumni} = data?.modular;

  return (
    <main className="site_main">
      <HomeBanner data={banner} />
      <HomeStats data={rank_section} />
      <StudyJNU data={program} modular={modularPrograms} />
      <WhyChoose data={why_choose_us} collaboration={collaboration} />
      <HomePlacement data={placements} modular={modularPlacements} />
      <HomeResearch data={research} modular={modularResearch} />
      <Experience data={experience_the_university} />
      <HomeAlumni data={alumni} modular={modularAlumni} />
      <Happenings data={happenings} modular={modularNewsEvents} />
      <HomeSocial data={social_wall} modular={modularSocialWall} />
      <FAQs data={f_a_q} modular={modularFAQ} />
    </main>
  );
}
