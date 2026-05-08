import { motion } from "framer-motion";

const sectionVariant = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const ScrollMotionLayout = ({ children }) => {
  return (
    <>
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div
              key={index}
              variants={sectionVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: false, // ✅ IMPORTANT
                margin: "-120px",
              }}
            >
              {child}
            </motion.div>
          ))
        : (
          <motion.div
            variants={sectionVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: false, // ✅ IMPORTANT
              margin: "-120px",
            }}
          >
            {children}
          </motion.div>
        )}
    </>
  );
};

export default ScrollMotionLayout;
