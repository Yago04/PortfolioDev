import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/AboutSection';
import Projects from './components/Projects';
import Footer from './components/Footer';
// (Você pode adicionar um componente de Contato depois)

function App() {
  return (
    // 'bg-dark-navy' é uma boa cor de fundo base
    <div className="bg-dark-navy">
      <Header />
      
      {/* O 'main' agrupa o conteúdo principal */}
      <main>
        <Home />
        <About />
        <Projects />
        {/* <Contact /> */}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;