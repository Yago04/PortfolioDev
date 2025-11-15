import React from 'react';

function Footer() {
  return (
    <footer className="py-8 bg-dark-navy">
      <div className="container mx-auto px-6 text-center">
        <p className="text-mid-text text-sm">
          Desenvolvido por [Seu Nome] com React & Tailwind CSS.
        </p>
        <p className="text-mid-text text-sm mt-2">
          &copy; {new Date().getFullYear()} Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;