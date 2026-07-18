import PageHeader from "@/components/layout/PageHeader/PageHeader";
import StartupSwitcher from "@/components/layout/StartupSwitcher/StartupSwitcher";
import OpportunityGate from "@/components/layout/OpportunityGate/OpportunityGate";
import ScreeningView from "@/components/sections/screening/components/ScreeningView";
import { startups, getStartup, getScreening } from "@/lib/data";

interface ScreeningPageProps {
  searchParams: Promise<{ startup?: string }>;
}

export default async function ScreeningPage({ searchParams }: ScreeningPageProps) {
  const params = await searchParams;
  const requestedId = params.startup;
  const currentId = requestedId && startups.some((s) => s.id === requestedId) ? requestedId : null;

  return (
    <>
      <PageHeader
        title="Scorecard"
        description="We score three separate things — the founders, the market, and the idea — and never blend them into one number. A great founder in a so-so market shouldn't get lost in an average."
      />
      {!currentId ? (
        <OpportunityGate
          startups={startups}
          basePath="/screening"
          title="Whose scorecard do you want to see?"
          description="Pick a startup to see how its founders, market, and idea each score on their own — nothing shows until you choose."
        />
      ) : (
        <>
          <StartupSwitcher startups={startups} currentId={currentId} basePath="/screening" />
          <ScreeningView startup={getStartup(currentId)!} screening={getScreening(currentId)} />
        </>
      )}
    </>
  );
}
