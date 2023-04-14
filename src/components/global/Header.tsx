'use client';

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { getReq } from '@utils/Requests';
import { openModal } from 'app/GlobalRedux/Features/modal/modalSlice';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

import MobileSideBar from './MobileSideBar';


const Header = () => {
  const path = usePathname();
  const [userData, setUserData] = React.useState<any>();

  React.useEffect(() => {
    const getUser = async () => {
      try {
        const data = await getReq('/user/get');
        setUserData(data?.data[0]);
      } catch (err) {
        console.log('err', err);
      }
    };

    getUser();
  }, []);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  return (
    <div className='sticky top-0 bg-[#FBFBFB]' style={{ zIndex: 10 }}>
      <div className="flex w-full py-4 md:py-8 justify-between">
        <div className="block md:hidden">
          <Image
            src={'/logo.png'}
            width={110}
            height={29.88}
            alt="logo"
            className="object-contain"
          />
        </div>

        <div className="bg-[#EDEDF380] max-w-[500px] h-10 hidden md:flex items-center justify-start rounded-md">
          <Image
            src={'/icons/search.png'}
            width={20}
            height={20}
            alt="search"
            className="mx-4"
          />
          <input
            className="bg-transparent  w-[100%] focus:outline-none"
            placeholder="Search"
          />
        </div>

        <div className="flex relative">
          <div className=" group mx-3 flex items-center cursor-pointer">
            <Image
              src={'/icons/notif.png'}
              width={25}
              height={25}
              alt="notification"
              className="object-contain"
            />

            <div className="bg-white group-hover:block overflow-y-auto hidden py-3 md:py-5 border absolute w-[90vw] md:w-[30vw] md:h-[40vh] h-[90vw] top-10 right-0 md:right-0 z-20 rounded-md shadow-lg xs:right-0">
              <div className="flex justify-between px-3 md:px-5">
                <div className="flex text-sm">
                  <div className="text-[13px] md:text-sm font-medium">
                    Notifications
                  </div>
                  <select className="text-[13px] md:text-sm text-gray-500 ml-2 w-14 outline-none">
                    <option>All</option>
                    <option>Option1</option>
                  </select>
                </div>

                <button className="text-[13px] md:text-sm text-[#1A1F36]">
                  Mark all as read
                </button>
              </div>

              <div className="">
                {Array(6)
                  .fill(1)
                  .map((ele, index) => (
                    <div
                      key={index}
                      className="flex md:mt-0 mt-3 md:p-4 border-b-[#E4E8EE] border-b px-3"
                    >
                      <div className="max-h-10 max-w-10 min-h-[40px] min-w-[40px] rounded-full bg-gray-500" />

                      <div className="ml-2">
                        <div className="text-xs md:text-sm font-semibold">
                          Lex Murphy requested access to see your Figma History
                        </div>

                        <div className="text-xs text-gray-400 my-3 md:mb-0 font-semibold">
                          Today at 9:42 AM
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <Image
            src={'/icons/search.svg'}
            width={20}
            height={5}
            alt="search"
            className='md:hidden'
          />
          <button onClick={() => setIsOpen(!isOpen)} data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 ml-2 text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-default" aria-expanded="false">
            <span className="sr-only">Open main menu</span>
            <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
          </button>
          {
            isOpen && <MobileSideBar handleOpen={setIsOpen} />
          }

          <div className="hidden md:flex justify-start items-center text-[14px]">
            <Image src={'/icons/user.png'} width={30} height={30} alt="user" />
            <p className="ml-2">{userData?.full_name}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end border-b-2 pb-4 mb-4 w-full">
        <div>
          <p className="text-[#2B2C2E] text-2xl font-bold">
            {path === '/dashboard' && 'Dashboard'}
            {path === '/integrations' && 'Integrations'}
            {path === '/teams' && 'Teams'}
            {path === '/settings' && 'Settings'}
          </p>

          <div className="flex justify-start items-end mt-1.5">
            <p className="text-[#717986] text-sm">
              {path === '/dashboard' && 'Activity of your team members'}
              {path === '/integrations' && 'Add integrations to get notified'}
              {path === '/teams' && 'Manage your team members'}
              {path === '/settings' && 'Manage your personal settings'}
            </p>

            {path === '/' && (
              <div className="cursor-pointer">
                <Image
                  src={'/icons/reload.png'}
                  width={20}
                  height={20}
                  alt="reload"
                  className="ml-2"
                />
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-start items-center mt-6">
          <div className="flex cursor-pointer" onClick={() => dispatch(openModal())}>
            {path === '/teams' &&
              <>
                <Image src="/icons/add.svg" width={10} height={10} alt={'logo'} className="max-xxs:hidden" />
                <p className="text-[#0075FF] text-sm ml-2 xs:text-xs sm:text-sm">
                  Add member
                </p>
              </>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
