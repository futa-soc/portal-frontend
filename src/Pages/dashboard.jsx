import {
  ActiveElectionStatCard,
  PaymentStatusStatCard,
  WelcomeStatCard,
  ActivitiesStatCard,
} from "../Component/statCards";
import AdminLayout from "../Layout/adminlayout";

export default function Dashboard() {
  return (
    <AdminLayout>
    <div className="space-y-6">
      <WelcomeStatCard />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <ActiveElectionStatCard />
        <PaymentStatusStatCard />
      </div>
      <ActivitiesStatCard />
    </div>
    </AdminLayout>
  );
}
