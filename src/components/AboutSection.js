import React from 'react';

function AboutSection() {
  return (
    <section id="about" className="py-20 bg-dark-navy text-center">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-4xl font-bold text-accent mb-8">
          Sobre Mim
        </h2>
        <div className="text-lg text-mid-text space-y-6 text-left">
          <p>
            Olá! Meu nome é [Seu Nome] e eu sou um apaixonado por tecnologia. 
            Comecei minha jornada no mundo do desenvolvimento em [ano] e desde 
            então tenho me dedicado a aprender e construir aplicações web modernas.
          </p>
          <p>
            Minha principal stack inclui React, JavaScript (ES6+), Node.js, e claro, 
            Tailwind CSS. Estou sempre buscando novos desafios e projetos 
            onde eu possa fazer a diferença.
          </p>
          <p>
            Quando não estou programando, você pode me encontrar [seu hobby aqui].
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;