import Link from "@medialane/ui/link";
import { MedialaneLogoFull as MedialaneLogo } from "@medialane/ui/brand-logo";

export function SiteFooter() {
  return (
  <footer className="bg-background border-t border-border/60 px-6 sm:pr-24 py-8 mt-auto">
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <p className="text-xs">© {new Date().getFullYear()} Medialane DAO</p>
      <nav className="flex items-center gap-4 flex-wrap justify-center">
        <Link href="/marketplace" className="hover:text-foreground transition-colors">Trade</Link>
        <Link href="/launchpad" className="hover:text-foreground transition-colors">Launch</Link>
        <a href="https://docs.medialane.io" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Docs</a>
        <a href="https://docs.medialane.io/guidelines/terms" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Terms</a>
        <a href="https://docs.medialane.io/guidelines/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Privacy</a>
        <a href="https://x.com/medialane_io" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">X</a>
      </nav>
      <div className="flex items-center gap-2">
        <MedialaneLogo />
      </div>
    </div>
  </footer>
  );
}
