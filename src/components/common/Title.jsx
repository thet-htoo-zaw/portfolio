import { motion } from 'framer-motion'

const Title = ({ 
  children, 
  level = 2,
  className = '',
  gradient = false,
  center = true,
  ...props 
}) => {
  const baseClasses = 'font-bold'
  
  const levelClasses = {
    1: 'text-5xl lg:text-6xl',
    2: 'text-4xl lg:text-5xl',
    3: 'text-3xl lg:text-4xl',
    4: 'text-2xl lg:text-3xl',
    5: 'text-xl lg:text-2xl',
    6: 'text-lg lg:text-xl'
  }
  
  const gradientClasses = gradient ? 'bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent' : 'text-gray-900 dark:text-white'
  const centerClasses = center ? 'text-center' : ''
  
  const classes = `${baseClasses} ${levelClasses[level]} ${gradientClasses} ${centerClasses} ${className}`
  
  const Component = `h${level}`
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <Component className={classes} {...props}>
        {children}
      </Component>
    </motion.div>
  )
}

export default Title
