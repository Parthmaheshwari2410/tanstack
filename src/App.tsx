
import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Pokemon from './Pokemon';



const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Pokemon />
    </QueryClientProvider>
  );
};

export default App;


