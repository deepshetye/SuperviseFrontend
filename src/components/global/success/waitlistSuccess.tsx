import React from 'react';
import Authlayout from '@components/global/AuthLayout';
import { motion } from 'framer-motion';
import { AnimatePresence } from 'framer-motion';
import Image from 'next/legacy/image';

const WaitlistSuccess = () => {
  return (
    <Authlayout>
      <div className="overflow-hidden rounded-md">
        <div className="h-screen w-screen  relative justify-center items-center flex flex-col">
          <Image
            layout="fill"
            objectFit="cover"
            alt="background"
            src="/icons/auth-bg.svg"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={'check-ion'}
              animate={{
                scale: [1, 2, 2, 1, 1],
                rotate: [0, 0, 270, 270, 0],
                borderRadius: ['20%', '20%', '38%', '38%', '20%'],
              }}
            >
              <div className="relative rounded-full w-24 h-24 bg-[#EDF1F7] flex justify-center items-center">
                <Image
                  layout="fixed"
                  height={40}
                  width={40}
                  objectFit="contain"
                  alt="success-tick"
                  src="/icons/success-tick.svg"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          <h2 className="relative mt-10 text-lg font-sembold text-white xs:max-w-xs text-center">
            Thanks for signing up. We’ll let you know when Supervise is live.
          </h2>
        </div>
      </div>
    </Authlayout>
  );
};

export default WaitlistSuccess;
