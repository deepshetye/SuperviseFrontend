'use client';

import React, { lazy, Suspense, useState } from 'react';
import { Loader } from '@components/Loader';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const AddMemberToTeamModal = lazy(() =>
  import('@components/modals/AddMemberToTeamModal'),
);
const MemberDetailViewModal = lazy(() =>
  import('@components/modals/MemberDetailViewModal'),
);

const Activity = () => {
  const [showAddMemberModal, setShowAddMemberModal] = useState<boolean>(false);
  const [showMemberViewModal, setShowMemberViewModal] =
    useState<boolean>(false);
  const router = useRouter();

  return (
    <Suspense  fallback={<Loader />}>
      {showAddMemberModal && (
        <AddMemberToTeamModal setShowModal={setShowAddMemberModal} />
      )}
      {showMemberViewModal && (
        <MemberDetailViewModal setShowModal={setShowMemberViewModal} />
      )}

      <div className="flex justify-between items-center mb-4">
        <div onClick={()=>router.back()} className="w-full flex items-center mt-2">
          <Image
            alt="Search Icon"
            src="/icons/backIcon.png"
            height={10}
            width={10}
            className="object-contain"
          />

          <div className="h-8 w-8 ml-3 bg-slate-500 rounded-full" />

          <div className="font-semibold text-2xl ml-2 sm:text-sm xs:text-sm xxs:text-xs md:text-sm">John Smith&apos;s Activity</div>
        </div>

        <select className="py-2 pl-4 font-medium cursor-pointer border-r-[16px] border-[#F4F8F7] bg-[#F4F8F7] text-[#263048] text-sm rounded-md">
          <option>07 - 08 Dec 2022</option>
        </select>
      </div>

      <hr />

      <div className="mt-5">
        <div className="flex">
          <Image
            alt="Search Icon"
            src="/icons/user.png"
            height={30}
            width={30}
            className="h-8 w-8 ml-3 rounded-full object-contain mr-3"
          />
          <p className='text-lg'>Arsalan Ali</p>
        </div>

        <div className="mt-2 gap-3">
          <div className="bg-white p-4 rounded-lg">
            <div className="flex mb-2">
              <Image
                alt="Search Icon"
                src="/icons/figma.png"
                height={30}
                width={30}
                className="object-contain"
              />

              <div className="text-lg font-normal ml-2">Recently made changes in Figma 2 min ago.</div>
            </div>
            <div className="flex items-center border-l ml-2 flex-wrap">

              <div className="text-sm py-2 pl-3">
                <p className='ml-2 text-xl mb-2'>OLD</p>
                <Image
                  alt="Search Icon"
                  src="/icons/old-activity.svg"
                  width={100}
                  height={100}
                  className="object-contain w-96"
                />
              </div>
              <Image alt="Search Icon"
                  src="/icons/right-arrow.svg"
                  width={20}
                  height={20}
                  className="object-contain ml-2 sm:hidden xs:hidden md:block"  />
              <div className="text-sm py-2 pl-3">
                <p className='ml-2 text-xl mb-2'>NEW</p>
                <Image
                  alt="Search Icon"
                  src="/icons/old-activity.svg"
                  width={100}
                  height={100}
                  className="object-contain w-96"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </Suspense>
  );
};

export default Activity;
