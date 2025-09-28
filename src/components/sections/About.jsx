import { motion } from 'framer-motion'
import { Code, Coffee, Database, Server, GitBranch, Zap, Shield, Globe } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: <Code size={24} />, number: "100+", label: "Java Projects", color: "text-green-400" },
    { icon: <Database size={24} />, number: "50+", label: "Microservices", color: "text-blue-400" },
    { icon: <Server size={24} />, number: "5+", label: "Years Experience", color: "text-purple-400" },
    { icon: <Coffee size={24} />, number: "∞", label: "Cups of Coffee", color: "text-yellow-400" }
  ]

  const technologies = [
    { name: "Java", level: 95, color: "bg-red-500" },
    { name: "Spring Boot", level: 90, color: "bg-green-500" },
    { name: "Microservices", level: 85, color: "bg-blue-500" },
    { name: "React", level: 80, color: "bg-cyan-500" },
    { name: "PostgreSQL", level: 85, color: "bg-indigo-500" },
    { name: "Docker", level: 75, color: "bg-blue-600" }
  ]

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">About </span>
            <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              The Developer
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Crafting enterprise-grade solutions with passion, precision, and a cup of coffee ☕
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <h3 className="text-4xl font-bold text-white mb-6">
                Java Full-Stack Developer
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
                <p>
                  I'm a passionate Java developer with expertise in building scalable, enterprise-grade applications. 
                  My journey in software development started with a fascination for object-oriented programming 
                  and has evolved into mastering the entire Java ecosystem.
                </p>
                <p>
                  I specialize in Spring Boot, microservices architecture, and modern web technologies. 
                  I love solving complex problems with clean, maintainable code and believe in the power 
                  of well-designed software architecture.
                </p>
                <p>
                  When I'm not debugging code or designing system architectures, you'll find me exploring 
                  new Java features, contributing to open-source projects, or sharing knowledge with the 
                  developer community over a cup of coffee.
                </p>
              </div>
            </div>

            {/* Technology Skills */}
            <div className="space-y-4">
              <h4 className="text-2xl font-semibold text-white mb-4">Core Technologies</h4>
              <div className="grid grid-cols-2 gap-4">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    className="space-y-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{tech.name}</span>
                      <span className="text-gray-400 text-sm">{tech.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full ${tech.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 text-center hover:bg-gray-700/50 transition-all duration-300 hover:-translate-y-2 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-gray-700 to-gray-600 rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.number}</div>
                  <div className="text-sm text-gray-300 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Key Features */}
            <div className="space-y-4">
              <h4 className="text-2xl font-semibold text-white mb-6">What I Bring</h4>
              <div className="space-y-4">
                {[
                  { icon: <Zap size={20} />, title: "High Performance", desc: "Optimized Java applications with lightning-fast response times" },
                  { icon: <Shield size={20} />, title: "Enterprise Security", desc: "Robust security implementations and best practices" },
                  { icon: <GitBranch size={20} />, title: "Clean Architecture", desc: "Scalable microservices with SOLID principles" },
                  { icon: <Globe size={20} />, title: "Cloud Native", desc: "Deploy anywhere with Docker and Kubernetes" }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-gray-800/30 rounded-xl border border-gray-700 hover:bg-gray-700/30 transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h5 className="text-lg font-semibold text-white mb-1">{feature.title}</h5>
                      <p className="text-gray-300 text-sm">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
