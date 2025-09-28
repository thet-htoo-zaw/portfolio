import { motion } from 'framer-motion'

const Section = ({ 
  children, 
  id,
  className = '',
  background = 'white',
  padding = 'lg',
  ...props 
}) => {
  const backgroundClasses = {
    white: 'bg-white dark:bg-gray-900',
    gray: 'bg-gray-50 dark:bg-gray-800',
    dark: 'bg-gray-900 dark:bg-gray-950',
    gradient: 'bg-gradient-to-br from-slate-50 to-slate-200 dark:from-gray-900 dark:to-gray-800'
  }
  
  const paddingClasses = {
    sm: 'py-12',
    md: 'py-16',
    lg: 'py-20',
    xl: 'py-24'
  }
  
  const classes = `${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`
  
  return (
    <section id={id} className={classes} {...props}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}

export default Section
