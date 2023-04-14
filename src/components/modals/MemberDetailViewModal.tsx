import React, { Dispatch, SetStateAction } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';
import Image from 'next/image';

interface IProps {
  setShowModal: Dispatch<SetStateAction<boolean>>;
}

const MemberDetailViewModal = ({ setShowModal }: IProps) => {
  return (
    <OutsideClickHandler onOutsideClick={() => setShowModal((prev) => !prev)}>
      <div className="backdrop-blur-sm fixed h-screen w-full top-0 left-0 z-50 bg-black/[.3] flex justify-center items-center">
        <div className="bg-white md:min-w-[40vw] lg:max-w-md rounded-2xl overflow-hidden flex">
          <div className="my-4 md:my-8 px-4 md:px-9 w-full">
            <div className="text-base font-semibold flex justify-between items-center">
              <div>
                <div className="bg-gray-500 h-16 md:h-20 w-16 md:w-20 rounded-full" />
              </div>

              <div className="flex flex-row items-center">
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-white h-9 md:h-10 w-9 md:w-10 mr-2 flex justify-center items-center rounded-full border border-black/10  cursor-pointer"
                >
                  <Image
                    alt="Search Icon"
                    src="/icons/star.svg"
                    height={20}
                    width={20}
                    className="object-contain"
                  />
                </button>

                <button
                onClick={() => setShowModal(false)}
                className="bg-white px-7 py-2.5 text-base font-semibold rounded-full border  cursor-pointer"
              >
                Remove
              </button>
              </div>
            </div>

            <div className="mt-3 md:mt-5 pb-4 border-b">
              <div className="font-semibold text-xl md:text-2xl">
                John Smith
              </div>
              <div className="text-sm md:text-base text-gray-400 mt-0.5 md:mt-1.5">
                @johnsmith
              </div>
            </div>

            <div className="mt-2 md:mt-4 flex justify-between">
              <div className="font-medium text-sm md:text-lg">
                December 2022
              </div>

              <div className="text-xl flex text-gray-400">
                <div className="text-gray-500 hover:text-black cursor-pointer">
                  &#60;
                </div>

                <div className="ml-2 text-gray-500 hover:text-black cursor-pointer">
                  &#62;
                </div>
              </div>
            </div>

            <div className="grid grid-cols-6 md:grid-cols-12 gap-x-3 gap-y-3 mt-3 mb-6 md:mb-10">
              {Array(30)
                .fill(1)
                .map((ele, index) => (
                  <div
                    key={index}
                    className="h-10 md:h-12 w-10 mx-auto md:w-12 p-3 bg-[#EAEAEA] rounded-md flex items-center justify-center text-sm"
                  >
                    {index + 1}
                  </div>
                ))}
            </div>

            <hr className="my-3 md:my-4" />

            <div className="flex text-black/30 text-sm font-medium italic">
              Member since: December 4, 2022
            </div>
          </div>
        </div>
      </div>
    </OutsideClickHandler>
  );
};

export default MemberDetailViewModal;
