import { useAppStore } from '@/stores/app-store';
import { Layout } from '@/components/Layout';
import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';
import { AgentsPage } from './AgentsPage';
import { AgentFormPage } from './AgentFormPage';
import { ChatPage } from './ChatPage';
import { ChannelPage } from './ChannelPage';
import { NotificationsPage } from './NotificationsPage';
import { Toaster } from 'sonner';
import { useEffect } from 'react';
const pages = {
  dashboard: DashboardPage,
  agents: AgentsPage,
  'agent-form': AgentFormPage,
  chat: ChatPage,
  channel: ChannelPage,
  notifications: NotificationsPage,
};
export function HomePage() {
  const { isAuthenticated, currentPage } = useAppStore();
  // Auto-refresh polling every 30s
  useEffect(() => {
    if (!isAuthenticated) return;
    const interval = setInterval(() => {
      // trigger re-render to refresh data
      useAppStore.getState();
    }, 30000);
    return () => clearInterval(interval);
  }, [isAuthenticated]);
  if (!isAuthenticated || currentPage === 'login') {
    return <><LoginPage /><Toaster richColors closeButton /></>;
  }
  const PageComponent = pages[currentPage as keyof typeof pages] || DashboardPage;
  return (
    <Layout>
      <PageComponent />
      <Toaster richColors closeButton />
    </Layout>
  );
}