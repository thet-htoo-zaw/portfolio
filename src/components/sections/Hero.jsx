import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail, Download, Code, Coffee, Database, Server } from 'lucide-react'
import Button from '../ui/Button'
import { scrollToSection } from '../../utils'
import { SOCIAL_LINKS } from '../../utils/constants'

const Hero = () => {
  const scrollToAbout = () => scrollToSection('#about')

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Floating Code Elements */}
        <motion.div 
          className="absolute top-20 left-10 text-green-400 text-2xl opacity-20"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          &lt;/&gt;
        </motion.div>
        
        <motion.div 
          className="absolute top-40 right-20 text-blue-400 text-xl opacity-20"
          animate={{ 
            y: [0, 15, 0],
            rotate: [0, -3, 0]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        >
          { }
        </motion.div>
        
        <motion.div 
          className="absolute bottom-32 left-1/4 text-purple-400 text-lg opacity-20"
          animate={{ 
            y: [0, -10, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        >
          [ ]
        </motion.div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            className="space-y-6 max-w-4xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="flex items-center justify-center gap-4 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Code className="text-green-400 text-4xl" />
              <Coffee className="text-yellow-400 text-3xl" />
              <Database className="text-blue-400 text-4xl" />
              <Server className="text-purple-400 text-3xl" />
            </motion.div>

            <motion.h1
              className="text-6xl lg:text-8xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="text-white">Hello, I'm</span>
              <br />
              <span className="text-gradient bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Java Developer
              </span>
            </motion.h1>
            
            <motion.div
              className="flex flex-wrap justify-center gap-4 text-xl lg:text-2xl font-medium text-gray-300"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <span className="px-4 py-2 bg-gray-800/50 rounded-full border border-gray-700">
                Spring Boot
              </span>
              <span className="px-4 py-2 bg-gray-800/50 rounded-full border border-gray-700">
                Microservices
              </span>
              <span className="px-4 py-2 bg-gray-800/50 rounded-full border border-gray-700">
                Full Stack
              </span>
            </motion.div>
            
            <motion.p
              className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Crafting robust, scalable enterprise applications with Java, Spring ecosystem, and modern web technologies. 
              Passionate about clean architecture, performance optimization, and building solutions that make a difference.
            </motion.p>
            
            <motion.div
              className="flex flex-wrap justify-center gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button href="#projects" variant="primary" className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-2xl">
                  View My Projects
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button href="#contact" variant="outline" className="border-2 border-gray-600 text-gray-300 hover:bg-gray-800 hover:border-gray-500 px-8 py-4 text-lg font-semibold rounded-full">
                  Let's Connect
                </Button>
              </motion.div>
            </motion.div>
            
            <motion.div
              className="flex justify-center gap-6 mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              {[
                { icon: Github, href: "https://github.com", color: "hover:text-green-400", bgColor: "bg-gray-800/50 hover:bg-gray-700/50" },
                { icon: Linkedin, href: "https://linkedin.com", color: "hover:text-blue-400", bgColor: "bg-gray-800/50 hover:bg-gray-700/50" },
                { icon: Mail, href: "mailto:your.email@example.com", color: "hover:text-red-400", bgColor: "bg-gray-800/50 hover:bg-gray-700/50" },
                { icon: Download, href: "/resume.pdf", color: "hover:text-purple-400", bgColor: "bg-gray-800/50 hover:bg-gray-700/50" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-14 h-14 ${social.bgColor} rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-700`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
        
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-500 cursor-pointer group"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          onClick={scrollToAbout}
        >
          <motion.div
            className="flex flex-col items-center gap-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Scroll Down</span>
            <ChevronDown size={24} className="text-gray-500 group-hover:text-white transition-colors" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
