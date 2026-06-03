import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">AnTinfoil</h3>
            <p className="text-sm leading-relaxed">
              Myth-busting blog dedicated to separating fact from fiction. We dig
              into the stories behind the headlines.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Navigate</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/articles" className="hover:text-teal transition-colors">
                  Articles
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-teal transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/feed.xml" className="hover:text-teal transition-colors">
                  RSS Feed
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Projects</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://nokool.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal transition-colors"
                >
                  NoKool &mdash; Track Politicians
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} AnTinfoil. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
