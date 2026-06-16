import { motion } from "framer-motion";

export default function CareerNav({ activeSection, items, onNavigate, visible }) {
  return (
    <motion.nav
      className="career-nav"
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -24 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={activeSection === item.id ? "career-link is-active" : "career-link"}
          onClick={() => onNavigate(item.id)}
        >
          <span>{item.icon}</span>
          <strong>{item.label}</strong>
        </button>
      ))}
    </motion.nav>
  );
}
