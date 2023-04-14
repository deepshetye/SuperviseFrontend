'use client';

import React, { useEffect, useMemo, useState } from 'react';
import SettingCheckbox from '@components/settings/SettingCheckbox';
import { Button, Modal } from 'antd';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

const Animate = dynamic(() => import('@components/Animation'), { ssr: false });

const Settings = () => {

  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  function logout() {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('token');
    }
    router.push('/signin');
  }
  const handleOk = () => {
    logout();
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const isUserLoggedIn = useMemo(
    () => ({
      user:
        typeof window !== 'undefined' ? window.localStorage.getItem('token') : false,
    }),
    [],
  );
  useEffect(() => {
    if (!isUserLoggedIn.user) {
      router.push('/signin');
    }
  }, [isUserLoggedIn.user, router]);
  return (
    <Animate>
      <div className="bg-white sm:min-w-fit lg:min-w-[69.25rem] lg:min-h-[30.938rem] rounded-3xl my-5 py-14 px-6 sm:px-12 ">
        <div className="min-h-[10.95rem] sm:grid sm:grid-cols-1 md:grid md:grid-cols-2  xxs:flex xxs:flex-col xs:flex xs:flex-col xxs:justify-start">
          <span className="flex flex-col justify-center xs:py-4 sm:py-0">
            <h2 className="text-lg text-[#002D56] font-medium">Account</h2>
            <p className="text-sm text-[#00172C]/[.57] mt-2.5 max-w-[19rem]">
              Find your email or change your password with few clicks
            </p>
          </span>
          <span className="md:grid md:grid-rows-2 md:pl-24 xxs:pl-0  xs:pl-0 xs:w-full xxs:justify-start xxs:mt-5">
            <div className="max-w-[27.625rem]">
              <label
                htmlFor="first_name"
                className="block mb-2 text-base font-medium text-gray-900 dark:text-white"
              >
                Email
              </label>
              <input
                type="email"
                id="first_name"
                className="border border-gray-100 text-[#002D56] pl-5 py-2.5 min-h-12 text-base rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full  dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 my-3"
                placeholder="John"
                required
              />
            </div>
            <div className="max-w-[27.625rem] mt-1">
              <label
                htmlFor="first_name"
                className="block mb-2 text-base font-medium text-gray-900 dark:text-white"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  className="w-full border border-gray-100 text-[#002D56] pl-5 py-2.5 min-h-12 text-base rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 my-3"
                  placeholder="Password"
                  maxLength={24}
                  required
                />
                <button
                  type="submit"
                  className="text-blue-700 absolute right-6 bottom-2.5  font-medium rounded-lg text-base"
                >
                  Change
                </button>
              </div>
            </div>
          </span>
        </div>

        <div className="w-[100%] h-0 border-b-2 my-7" />

        <div className="min-h-[10.95rem] md:grid md:grid-cols-2 ">
          <span className="flex flex-col justify-center">
            <h2 className="text-lg text-[#002D56] font-medium">
              Notifications
            </h2>
            <p className="text-sm text-[#00172C]/[.57] mt-2.5 max-w-[19rem]">
              Enable all the notification based on your needs
            </p>
          </span>
          <span className="flex flex-col justify-center xxs:pl-0 md:pl-24 pt-7 ">
            <SettingCheckbox
              checked
              value=""
              id="check-one"
              label="Notify me when someone have activity"
            />
            <SettingCheckbox
              checked
              value=""
              id="check-one"
              label="Notify me when someone have activity"
            />
            <SettingCheckbox
              checked
              value=""
              id="check-one"
              label="Notify me when someone have activity"
            />
            <SettingCheckbox
              checked
              value=""
              id="check-one"
              label="Notify me when someone have activity"
            />
          </span>
        </div>
        <Button className='px-4 py-3 bg-red-500 flex justify-center items-center text-white hover:text-white' onClick={showModal}>Logout</Button>
        <Modal okButtonProps={{ style: { backgroundColor: 'red' } }} title="Logout" open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
          <p>Are you sure you want to logout?</p>
        </Modal>

      </div>
    </Animate>
  );
};

export default Settings;
