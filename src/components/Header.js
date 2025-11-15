import React from 'react';

function Header() {
  return (
    <header className="bg-dark-navy fixed top-0 left-0 right-0 z-10 shadow-lg">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Seu Logo ou Nome */}
        <a href="#home" className="text-2xl font-bold text-accent">
          SeuNome()
        </a>
        
        {/* Links de Navegação */}
        <ul className="flex space-x-6">
          <li>
            <a href="#about" className="text-light-text hover:text-accent transition duration-300">
              Sobre
            </a>
          </li>
          <li>
            <a href="#projects" className="text-light-text hover:text-accent transition duration-300">
              Projetos
            </a>
          </li>
          <li>
            <a href="#contact" className="text-light-text hover:text-accent transition duration-300">
              Contato
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;