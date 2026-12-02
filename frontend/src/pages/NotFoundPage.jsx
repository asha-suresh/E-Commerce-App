import { EmptyState } from '../components/States';

export default function NotFoundPage() {
  return <EmptyState icon="search" title="Page not found" action={{ to: '/', label: 'Go to the shop' }}>The page you're looking for doesn't exist.</EmptyState>;
}
