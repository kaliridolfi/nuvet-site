import HeroLaptopStage from '../components/hero/HeroLaptopStage';
import WorkspaceSpotlight from '../components/sections/WorkspaceSpotlight';
import PricingSection from '../components/sections/PricingSection';
import FaqSection from '../components/sections/FaqSection';
import ClosingAndFooter from '../components/sections/ClosingAndFooter';

interface HomePageProps {
  onHeroProgress?: (progress: number) => void;
  onNavigateTarget: (route: '/' | '/destaques', hash?: string) => void;
  onScrollToId: (id: string) => void;
}

export default function HomePage({
  onHeroProgress,
  onNavigateTarget,
  onScrollToId,
}: HomePageProps) {
  const handleInternalFaqLink = (to: string) => {
    const [pathPart, hashPart] = to.split('#');
    const route = pathPart === '/destaques' ? '/destaques' : '/';
    onNavigateTarget(route, hashPart);
  };

  return (
    <main id="conteudo">
      <HeroLaptopStage
        onExplorePlatform={() => onScrollToId('diferenciais')}
        onHeroProgress={onHeroProgress}
      />

      {/* Light Glassmorphism Content Sheet overlapping Hero bottom */}
      <div className="light-glass-canvas relative z-10 -mt-10 rounded-t-[36px] border-t border-white/90 shadow-[0_-28px_60px_rgba(3,10,13,0.42)] sm:rounded-t-[44px]">
        <WorkspaceSpotlight />
        <PricingSection onScrollToPlan={(planId) => onScrollToId(planId)} />
        <FaqSection onInternalLinkClick={handleInternalFaqLink} />
      </div>

      <ClosingAndFooter onNavigateTarget={onNavigateTarget} />
    </main>
  );
}
