import React from 'react';

function Home() {
  return (
    // 'min-h-screen' garante que ocupe a tela toda
    // 'pt-20' compensa a altura do header fixo
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center bg-dark-navy pt-20"
    >
      <div className="max-w-3xl text-left px-6">
        <p className="text-accent text-lg font-mono mb-4">
          Olá, meu nome é
        </p>
        
        <h1 className="text-5xl md:text-7xl font-bold text-light-text mb-4">
          Seu Nome Completo.
        </h1>
        
        <h2 className="text-4xl md:text-6xl font-bold text-mid-text mb-8">
          Eu crio soluções para a web.
        </h2>
        
        <p className="text-mid-text text-lg max-w-xl mb-10">
          Sou um desenvolvedor focado em criar (e ocasionalmente de_sign_) 
          experiências digitais incríveis. Atualmente, estou focado em... 
          [Complete sua descrição aqui].
        </p>
        
        <a 
          href="#projects" 
          className="text-accent border border-accent rounded px-6 py-3 
                     hover:bg-accent/10 transition duration-300"
        >
          Veja meus projetos!
        </a>
      </div>
    </section>
  );
}

export default Home;