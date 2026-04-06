
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { TransactionsSection } from './components/dashboard/TransactionsSection';

function App() {
  return (
    <DashboardLayout>
      <DashboardOverview />
      <TransactionsSection />
    </DashboardLayout>
  );
}

export default App;
