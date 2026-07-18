import PageHeader from "@/components/layout/PageHeader/PageHeader";
import DashboardView from "@/components/sections/dashboard/components/DashboardView";
import { startups } from "@/lib/data";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="A quick look at every startup you're watching, best first. Tell us what you care about and we'll rank them for you."
      />
      <DashboardView startups={startups} />
    </>
  );
}
