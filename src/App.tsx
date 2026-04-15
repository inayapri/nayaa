/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#fdf8f6] flex items-center justify-center p-4 selection:bg-rose-100">
      <main className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <h1 className="text-5xl md:text-7xl font-serif text-rose-900 tracking-tight">
            Inayaa Bonekaa
          </h1>
          
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-rose-200" />
            <p className="text-rose-400 font-medium uppercase tracking-[0.2em] text-xs">
              Handcrafted with Love
            </p>
            <div className="h-px w-12 bg-rose-200" />
          </div>
        </motion.div>
      </main>

      {/* Decorative elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-100/50 rounded-full blur-3xl" />
      </div>
    </div>
  );
}

