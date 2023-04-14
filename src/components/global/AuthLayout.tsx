import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';

// import { usePathname } from 'next/navigation';
import '../../../styles/globals.css';

export default function Authlayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const path = usePathname();

  return (
    <div className="min-h-screen w-screen flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          // key={path ? path : 'empty'}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
