import {
  ActiveElectionStatCard,
  PaymentStatusStatCard,
  WelcomeStatCard,
  ActivitiesStatCard,
} from "../Component/statCards";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <WelcomeStatCard />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <ActiveElectionStatCard />
        <PaymentStatusStatCard />
      </div>
      <ActivitiesStatCard />
    </div>
  );
}
