import { motion } from 'framer-motion'
import { Code, Palette, Users, Award } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: <Code size={24} />, number: "50+", label: "Projects Completed" },
    { icon: <Users size={24} />, number: "30+", label: "Happy Clients" },
    { icon: <Award size={24} />, number: "5+", label: "Years Experience" },
    { icon: <Palette size={24} />, number: "100+", label: "Designs Created" }
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center mb-12 text-gradient"
          data-aos="fade-up"
        >
          About Me
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            className="space-y-6"
            data-aos="fade-right"
          >
            <h3 className="text-3xl font-semibold text-gray-900">Passionate Developer & Designer</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I'm a creative developer with a passion for building exceptional digital experiences. 
                With over 5 years of experience in web development, I specialize in creating 
                responsive, user-friendly applications that combine beautiful design with 
                robust functionality.
              </p>
              <p>
                My journey began with a curiosity about how websites work, and it has evolved 
                into a deep understanding of modern web technologies. I love turning complex 
                problems into simple, elegant solutions.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing 
                to open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>
            
            <div className="space-y-4">
              <motion.div
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                  🚀
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Fast & Efficient</h4>
                  <p className="text-gray-600">Optimized code for better performance</p>
                </div>
              </motion.div>
              
              <motion.div
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-2xl">
                  🎨
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Creative Design</h4>
                  <p className="text-gray-600">Beautiful and intuitive user interfaces</p>
                </div>
              </motion.div>
              
              <motion.div
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-primary-500 rounded-full flex items-center justify-center text-2xl">
                  📱
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Responsive</h4>
                  <p className="text-gray-600">Works perfectly on all devices</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-6"
            data-aos="fade-left"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                data-aos="scale-in"
                data-aos-delay={100 + index * 100}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-indigo-500 mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
