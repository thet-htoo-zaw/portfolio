import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React", level: 95 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "HTML/CSS", level: 95 },
        { name: "Vue.js", level: 80 },
        { name: "Next.js", level: 85 }
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Python", level: 85 },
        { name: "Express.js", level: 88 },
        { name: "Django", level: 75 },
        { name: "PostgreSQL", level: 80 },
        { name: "MongoDB", level: 85 }
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git", level: 90 },
        { name: "Docker", level: 75 },
        { name: "AWS", level: 70 },
        { name: "Figma", level: 85 },
        { name: "Webpack", level: 80 },
        { name: "Jest", level: 75 }
      ]
    }
  ]

  const technologies = [
    { name: "React", icon: "⚛️", color: "#61dafb" },
    { name: "JavaScript", icon: "🟨", color: "#f7df1e" },
    { name: "TypeScript", icon: "🔷", color: "#3178c6" },
    { name: "Node.js", icon: "🟢", color: "#339933" },
    { name: "Python", icon: "🐍", color: "#3776ab" },
    { name: "MongoDB", icon: "🍃", color: "#47a248" },
    { name: "PostgreSQL", icon: "🐘", color: "#336791" },
    { name: "Docker", icon: "🐳", color: "#2496ed" },
    { name: "AWS", icon: "☁️", color: "#ff9900" },
    { name: "Git", icon: "📦", color: "#f05032" },
    { name: "Figma", icon: "🎨", color: "#f24e1e" },
    { name: "Vue.js", icon: "💚", color: "#4fc08d" }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center mb-12 text-gradient"
          data-aos="fade-up"
        >
          Skills & Technologies
        </motion.h2>

        <div className="space-y-16">
          <div className="grid lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                data-aos="fade-up"
                data-aos-delay={categoryIndex * 200}
              >
                <h3 className="text-2xl font-bold text-center mb-8 text-gradient">{category.title}</h3>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className="space-y-2"
                      data-aos="fade-up"
                      data-aos-delay={categoryIndex * 200 + skillIndex * 100}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-900">{skill.name}</span>
                        <span className="text-indigo-500 font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full relative"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.5 + categoryIndex * 0.2 + skillIndex * 0.1 }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center"
            data-aos="fade-up"
          >
            <h3 className="text-3xl font-bold mb-12 text-gray-900">Technologies I Work With</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 max-w-4xl mx-auto">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
                  data-aos="scale-in"
                  data-aos-delay={index * 50}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-3 group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: tech.color }}
                  >
                    {tech.icon}
                  </div>
                  <span className="text-sm font-semibold text-gray-900 text-center block">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills