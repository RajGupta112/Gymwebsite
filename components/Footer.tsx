import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Company: ['About', 'Careers', 'Blog', 'Press'],
    Product: ['Features', 'Pricing', 'Security', 'Roadmap'],
    Legal: ['Privacy', 'Terms', 'Contact', 'Support'],
    Social: ['Twitter', 'Instagram', 'Facebook', 'LinkedIn']
  }

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Logo Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">⚡</span>
              </div>
              <span className="text-white font-bold text-lg">Power House</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Transform your body, strengthen your mind, and achieve your fitness goals with GymPro.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-4">
              {['f', 't', 'i', 'in'].map((social, index) => (
                <button
                  key={index}
                  className="w-10 h-10 rounded-lg border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 flex items-center justify-center text-foreground hover:text-accent"
                >
                  {social === 'f' && '👍'}
                  {social === 't' && '𝕏'}
                  {social === 'i' && '📷'}
                  {social === 'in' && '💼'}
                </button>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-accent transition-colors text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-12 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              © {currentYear} GymPro. All rights reserved. | Helping you transform your life, one rep at a time.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                Terms of Service
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors text-sm">
                Cookie Settings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
