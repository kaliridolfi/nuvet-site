import HeroLaptopStage from '../components/hero/HeroLaptopStage';
import WorkspaceSpotlight from '../components/sections/WorkspaceSpotlight';
import WhatsAppNotificationsSection from '../components/sections/WhatsAppNotificationsSection';
import PricingSection from '../components/sections/PricingSection';
import FaqSection from '../components/sections/FaqSection';
import ClosingAndFooter from '../components/sections/ClosingAndFooter';

interface HomePageProps {
  heroTheme?: 'dark' | 'light';
  onHeroProgress?: (progress: number) => void;
  onNavigateTarget: (route: '/' | '/destaques', hash?: string) => void;
  onScrollToId: (id: string) => void;
}

export default function HomePage({
  heroTheme = 'light',
  onHeroProgress,
  onNavigateTarget,
  onScrollToId,
}: HomePageProps) {
  const handleInternalFaqLink = (to: string) => {
    const [pathPart, hashPart] = to.split('#');
    const route = pathPart === '/destaques' ? '/destaques' : '/';
    onNavigateTarget(route, hashPart);
  };

  const sheetShadow =
    heroTheme === 'light'
      ? 'shadow-[0_-18px_48px_rgba(7,21,39,0.08)]'
      : 'shadow-[0_-28px_60px_rgba(3,10,13,0.42)]';

  return (
    <main id="conteudo">
      <HeroLaptopStage
        theme={heroTheme}
        onExplorePlatform={() => onScrollToId('diferenciais')}
        onHeroProgress={onHeroProgress}
      />

      {/* Light Glassmorphism Content Sheet overlapping Hero bottom */}
      <div
        className={`light-glass-canvas relative z-10 -mt-10 rounded-t-[36px] border-t border-white/90 sm:rounded-t-[44px] ${sheetShadow}`}
      >
        <WorkspaceSpotlight />
        <WhatsAppNotificationsSection
          onNavigateTarget={onNavigateTarget}
          onScrollToPlans={() => onScrollToId('planos')}
        />
        <PricingSection onScrollToPlan={(planId) => onScrollToId(planId)} />
        <FaqSection onInternalLinkClick={handleInternalFaqLink} />
      </div>

      <ClosingAndFooter onNavigateTarget={onNavigateTarget} />
    </main>
  );
}
