export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div className="flex flex-col gap-2">
          <span className="font-heading font-bold text-xl text-white">MyLaksh</span>
          <p className="text-sm text-muted-foreground">
            Made with ❤️ in Gurugram for India's Future Engineers.
          </p>
        </div>
        
        <div className="flex gap-6">
          {/* Social Placeholders */}
          {['Twitter', 'Instagram', 'LinkedIn'].map((social) => (
            <a 
              key={social} 
              href="#" 
              className="text-sm text-muted-foreground hover:text-white transition-colors"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}