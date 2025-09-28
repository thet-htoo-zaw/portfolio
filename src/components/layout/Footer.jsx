import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github size={20} />,
      url: 'https://github.com',
      color: '#333'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin size={20} />,
      url: 'https://linkedin.com',
      color: '#0077b5'
    },
    {
      name: 'Email',
      icon: <Mail size={20} />,
      url: 'mailto:your.email@example.com',
      color: '#ea4335'
    }
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12 mb-12">
          <motion.div
            className="space-y-6"
            data-aos="fade-up"
          >
            <h3 className="text-2xl font-bold text-gradient">Portfolio</h3>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Creating beautiful, functional, and user-centered digital experiences.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  style={{ '--color': link.color }}
                  whileHover={{ 
                    backgroundColor: link.color,
                    scale: 1.1,
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <h4 className="text-xl font-semibold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 50}
                >
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href) }}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-300 font-medium"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="space-y-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h4 className="text-xl font-semibold">Contact Info</h4>
            <div className="space-y-3 text-gray-400">
              <p>your.email@example.com</p>
              <p>+1 (555) 123-4567</p>
              <p>San Francisco, CA</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-800 pt-8"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 flex items-center gap-2">
              © {currentYear} Portfolio. Made with 
              <Heart size={16} className="text-red-500 heartbeat" /> 
              by Your Name
            </p>
            <p className="text-gray-500 text-sm">
              All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer