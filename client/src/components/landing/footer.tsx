export function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div className="flex flex-col gap-3">
          <span className="font-heading font-bold text-2xl text-white">MyLaksh</span>
          <p className="text-sm text-muted-foreground">
            Made with ❤️ in Gurugram for India's Future Engineers & Doctors.
          </p>
        </div>
        
        <div className="flex gap-8">
          <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Our Mission</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">For Parents</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Twitter/X</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
}