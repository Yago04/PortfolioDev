import React from 'react';

// 1. Defina seus projetos aqui
const myProjects = [
  {
    id: 1,
    title: 'E-commerce de Insetos',
    description: 'Um e-commerce completo para venda de Tenebrios e Dubias, construído com React e com um backend em Node.js.',
    imageUrl: '/caminho/para/imagem1.jpg', // Coloque uma imagem na pasta /public
    liveUrl: '#', 
    repoUrl: '#'  
  },
  {
    id: 2,
    title: 'Meu Portfólio',
    description: 'O próprio site que você está vendo, feito com React e Tailwind CSS para mostrar minhas habilidades.',
    imageUrl: '/caminho/para/imagem2.jpg',
    liveUrl: '#', 
    repoUrl: '#'
  },
  // Adicione mais projetos...
];

function Projects() {
  return (
    <section id="projects" className="py-20 bg-dark-navy">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-accent mb-12 text-center">
          Projetos
        </h2>
        
        {/* Grid de Projetos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* 2. Mapeia os projetos para criar os cards */}
          {myProjects.map(project => (
            <div 
              key={project.id}
              className="bg-navy rounded-lg shadow-xl overflow-hidden 
                         flex flex-col
                         transition-transform duration-300 hover:-translate-y-2"
            >
              
              {/* Imagem do Projeto */}
              {/* <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover"/> */}
              <div className="w-full h-48 bg-mid-text/20">
                {/* Placeholder de imagem */}
              </div>

              {/* Conteúdo do Card */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold text-light-text mb-2">
                  {project.title}
                </h3>
                <p className="text-mid-text text-base flex-grow mb-4">
                  {project.description}
                </p>
                
                {/* Links */}
                <div className="flex space-x-4 mt-auto">
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-accent font-medium hover:underline"
                  >
                    Ver Ao Vivo
                  </a>
                  <a 
                    href={project.repoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-accent font-medium hover:underline"
                  >
                    Repositório
                  </a>
                </div>
              </div>
            </div>
          ))}
          
        </div>
      </div>
    </section>
  );
}

export default Projects;