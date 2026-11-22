import { useTheme } from './hooks/useTheme';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkExperience from './components/WorkExperience';
import Experience from './components/Experience';
import Labs from './components/Labs';
import Projects from './components/Projects';
import About from './components/About';
import Certificates from './components/Certificates';

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      <CustomCursor isDark={isDark} />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main>
        <Hero isDark={isDark} />
        <WorkExperience isDark={isDark} />
        <Experience isDark={isDark} />
        <Labs isDark={isDark} />
        <Projects isDark={isDark} />
        <About isDark={isDark} />
        <Certificates isDark={isDark} />
      </main>

      <footer className="py-12 text-center opacity-50 border-t border-white/10">
        <p>pedromiguelataides@gmail.com</p>
      </footer>
    </>
  );
}

export default App;
