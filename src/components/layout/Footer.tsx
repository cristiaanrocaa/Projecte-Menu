const Footer = () => {
  return (
    <footer className="bg-card shadow-sm py-6 mt-auto">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MenuSage. Todos los derechos reservados.</p>
        <p className="text-sm">Tu Guía Gastronómica Inteligente</p>
      </div>
    </footer>
  );
};

export default Footer;
