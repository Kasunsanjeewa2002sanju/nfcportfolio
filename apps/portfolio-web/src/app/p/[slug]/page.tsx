import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPortfolioBySlug } from '@/lib/apiClient';
import PortfolioHeader from '@/components/PortfolioHeader';
import ActionButtons from '@/components/ActionButtons';
import SocialLinks from '@/components/SocialLinks';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import SkillsGrid from '@/components/SkillsGrid';
import { AboutSection, ServicesSection, Footer } from '@/components/Sections';

interface Props {
  params: { slug: string }; 
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const portfolio = await getPortfolioBySlug(params.slug);

  if (!portfolio) {
    return {
      title: 'Portfolio Not Found',
    };
  }

  return {
    title: `${portfolio.fullName} | Portfolio`,
    description: portfolio.bio || `${portfolio.fullName}'s professional portfolio`,
    openGraph: {
      title: `${portfolio.fullName} | Portfolio`,
      description: portfolio.bio || `${portfolio.fullName}'s professional portfolio`,
      images: portfolio.avatarUrl ? [portfolio.avatarUrl] : [],
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${portfolio.fullName} | Portfolio`,
      description: portfolio.bio || `${portfolio.fullName}'s professional portfolio`,
      images: portfolio.avatarUrl ? [portfolio.avatarUrl] : [],
    },
  };
}

export default async function PortfolioPage({ params }: Props) {
  const portfolio = await getPortfolioBySlug(params.slug);

  if (!portfolio) {
    notFound();
  }

  return (
    <main className={`min-h-screen pb-8 theme-${portfolio.theme}`}>
      <PortfolioHeader portfolio={portfolio} />
      <ActionButtons portfolio={portfolio} />
      
      <AboutSection bio={portfolio.bio} about={portfolio.about} />
      <SocialLinks portfolio={portfolio} />
      <ExperienceTimeline experience={portfolio.experience} />
      <SkillsGrid skills={portfolio.skills} />
      <ServicesSection services={portfolio.services} />
      
      <Footer fullName={portfolio.fullName} />
    </main>
  );
}
