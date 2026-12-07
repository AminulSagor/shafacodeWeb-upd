import { getPublicProjects } from '@/actions/projects/get-public-projects';
import { getVideoStories } from '@/actions/video-stories/get-video-stories';
import CtaSection from '@/components/home/cta';
import Faq from '@/components/home/faq';
import HeroSection from '@/components/home/hero';
import Kickoff from '@/components/home/kickoff';
import Offer from '@/components/home/offer';
import PortfolioSection from '@/components/home/portfolio';
import PricingCta from '@/components/home/pricing-cta';
import Process from '@/components/home/process';
import TechStack from '@/components/home/tech-stack';
import Testimonials from '@/components/home/testimonials';
import ValueProps from '@/components/home/value-props';
import VideoStories from '@/components/home/video-stories';
import WhyChooseUs from '@/components/home/why-choose';
import WorkAnywhere from '@/components/home/work-anywhere';

const Homepage = async () => {
  const [projects, videoStories] = await Promise.all([getPublicProjects(), getVideoStories()]);

  return (
    <main>
      <HeroSection />
      <ValueProps />
      <Offer />
      <PortfolioSection projects={projects} />
      <Process />
      <WhyChooseUs />
      <TechStack />
      <PricingCta />
      <Testimonials />
      {videoStories.enabled && (
        <VideoStories items={videoStories.stories.filter((s) => s.name.trim())} />
      )}
      <Faq />
      <Kickoff />
      <WorkAnywhere />
      <CtaSection />
    </main>
  );
};

export default Homepage;
