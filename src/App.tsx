import './App.css';
import { BootsAllHero } from './components/BootsAllHero';

function App() {
  return (
    <div className="dark-them">
      <div className="min-w-screen min-h-screen bg-[var(--color-bg)] flex justify-center items-center">
        <BootsAllHero />
      </div>
    </div>
  );
}

export default App;
