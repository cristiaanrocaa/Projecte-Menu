const Footer = () => {
  return (
    <footer className="bg-card shadow-sm py-6 mt-auto">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MenuSage. All rights reserved.</p>
        <p className="text-sm">Your Intelligent Food Guide</p>
      </div>
    </footer>
  );
};

export default Footer;
