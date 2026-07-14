import { TodoPage } from '@/pages/TodoPage';
import { ThemeProvider } from '@/contexts/ThemeProvider';

export function App() {
  return (
    <ThemeProvider>
      <TodoPage />
    </ThemeProvider>
  );
}
