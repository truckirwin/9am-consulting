import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="section-container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">9AM Consulting</h3>
            <p className="text-navy-300 text-base">
              Actionable Intelligence for mid-market companies navigating AI and technology transformation.
            </p>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-base text-navy-300">
              <li><Link href="/#services" className="hover:text-primary-400">AI Strategy</Link></li>
              <li><Link href="/#services" className="hover:text-primary-400">Technology Transformation</Link></li>
              <li><Link href="/#services" className="hover:text-primary-400">Security & Governance</Link></li>
              <li><Link href="/#services" className="hover:text-primary-400">Change Management</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-base text-navy-300">
              <li><Link href="/#about" className="hover:text-primary-400">About Us</Link></li>
              <li><Link href="/#team" className="hover:text-primary-400">Advisory Team</Link></li>
              <li><Link href="/#contact" className="hover:text-primary-400">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4">Connect</h4>
            <p className="text-base text-navy-300">
              Ready to transform your organization?
            </p>
            <Link href="/#contact" className="btn-primary mt-4 inline-block">
              Get Started
            </Link>
          </div>
        </div>
        
        <div className="border-t border-navy-800 mt-12 pt-8 text-center text-base text-navy-400">
          <p>&copy; {new Date().getFullYear()} 9AM Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

