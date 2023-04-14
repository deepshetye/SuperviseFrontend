import React from 'react';
import Authlayout from '@components/global/AuthLayout';
import Image from 'next/legacy/image';

const SignUpSuccess = () => {
  return (
    <Authlayout>
      <div className="overflow-hidden rounded-md">
        <div className="h-screen lg:w-screen  relative justify-center items-center flex ">
          <Image
            layout="fill"
            objectFit="cover"
            alt="background"
            src="/icons/auth-bg.svg"
          />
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
        </div>
      </div>
    </Authlayout>
  );
};

export default SignUpSuccess;
