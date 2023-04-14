'use client';

import React, { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import Authlayout from '@components/global/AuthLayout';
import { yupResolver } from '@hookform/resolvers/yup';
import { setDefault } from '@utils/Requests';
import { postRequest } from '@utils/Requests/apiRequest';
import { signInSchema } from '@utils/schemas/signin.schema';
import { message } from 'antd';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import LegacyImage from 'next/legacy/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Button = dynamic(() => import('@components/global/button/Button'));
const InputError = dynamic(() => import('@components/global/errors/InputErrors'));

const SignIn = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signInSchema),
  });

  const onSubmit = async (fields: any) => {
    try {
      setIsLoading(true);
      const response = await postRequest('/auth/signin', fields);
      message.success('Login Successfully');
      const { session } = response.data;
      setDefault(session.access_token);
      router.push('/dashboard', { forceOptimisticNavigation: true });
    } catch (error: any) {
    } finally {
      setIsLoading(false);
    }
  };

  const memoizeComponent = useMemo(() => (

    <Authlayout>
      <div className="bg-white  md:grid md:grid-cols-2  w-screen overflow-hidden">
        <div className="hidden min-h-screen md:w-full md:block relative">
          <LegacyImage
            layout="fill"
            objectFit="cover"
            alt="background"
            src="/icons/auth-bg.svg"
          />
          <div className="h-[199.11px] w-full px-32 pt-40">
            <LegacyImage
              layout="responsive"
              objectFit="contain"
              width={290}
              height={199.1}
              alt="demo"
              src="/icons/screens.png"
              priority
            />
          </div>
          <div className="flex flex-col w-full bottom-32 absolute px-4 justify-center items-center">
            <h3 className="text-3xl text-white font-bold max-w-[26.063rem] text-center justify-center items-center bg">
              Track Your Team&apos;s Productivity
            </h3>
            <p className="max-w-[26.313rem] text-center text-lg text-white/[.6] mt-5">
              Start tracking your team&apos;s productivity and get an overview of
              what&apos;s going on
            </p>
          </div>
        </div>
        <form className="bg-white w-full lg:px-[11.5rem] items-center">
          <div className="mt-24 flex justify-center">
            <div className="rounded-full border-2 border-black/10 w-20 h-20 flex justify-center items-center mb-5">
              <div className="w-9 h-9 relative ">
                <Image fill alt="demo" src="/icons/logo.svg" />
              </div>
            </div>
          </div>

          <div className="w-full text-center flex flex-col justify-center">
            <div className="max-w-[21.001rem] self-center">
              <h2 className="text-3xl text-center mb-2.5">Hello Again!</h2>
              <p className="text-[#00172C91]/[0.57] text-base  max-w-[24rem] mb-12 text-center">
                Find your email or change your password with few clicks
              </p>

              <label className="relative block my-3">
                <input
                  className="h-12 placeholder:text-slate-400 text-xs block px-3.5 pt-1 focus-visible:bg-white bg-[#F9FAFE] w-full  border border-black/10 rounded-md  focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 sm:text-sm mt-2 invalid:ring-offset-red-500 invalid:ring-1"
                  placeholder="Type your email here"
                  type="email"
                  {...register('email')}
                />
                <span className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-sm">
                  <p className="h-5 w-5 mt-1">@</p>
                </span>
                <InputError text={errors.email?.message?.toString() || ''} />
              </label>
              <label className="relative block my-3">
                <input
                  className="h-12 placeholder:text-slate-400 text-xs block px-3.5 pt-1 focus-visible:bg-white bg-[#F9FAFE] w-full  border border-black/10 rounded-md  focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 sm:text-sm mt-2 invalid:ring-offset-red-500 invalid:ring-1"
                  placeholder="Password"
                  type="password"
                  {...register('password')}
                />
                <span className="absolute inset-y-0 right-0 flex items-center pr-3.5 pt-2.5">
                  <p className="h-5 w-5 mt-1">
                    <Image
                      width={12}
                      height={12}
                      alt="lock"
                      src="/icons/lock.svg"
                    />
                  </p>
                </span>
                <InputError
                  text={errors.password?.message?.toString() || ''}
                />
              </label>
              <div className="w-full flex justify-between items-center mt-3 mb-10">
                <div className="flex items-center">
                  <input
                    id={'remember'}
                    type="checkbox"
                    className={
                      'w-3.5 h-3.5 bg-gray-100 border-black/10 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600'
                    }
                  />
                  <label
                    htmlFor={'remember'}
                    className={'ml-2 text-xs text-[#002D56]'}
                  >
                    Remember Me
                  </label>
                </div>

                <a className="text-xs text-[#275BC3] hover:text-[#275BC3]/[80]">
                  Forget Password?
                </a>
              </div>
              <Button
                type={'submit'}
                disabled={isLoading}
                style="w-full bg-[#275BC3] disabled:bg-[#275BC3]/[0.5] border-0 h-12"
                label=""
                isOutlined={false}
                isRounded={false}
                onClick={handleSubmit(onSubmit)}
              >
                {isLoading ? <h1>Loading</h1> : <p className="text-white text-sm text-center font-medium ml-2.5">
                  Login
                </p>}

              </Button>
              <Button
                label=""
                isOutlined={false}
                isRounded={false}
                style="w-full bg-white border border-black/10 h-12 hover:bg-slate-100 "
              >
                <div className="flex justify-center items-center w-full">
                  <Image
                    width={16}
                    height={16}
                    alt="google"
                    src="/icons/google.svg"
                  />

                  <p className="text-[#414047] text-sm text-center font-medium ml-2.5">
                    Sign in with Google
                  </p>
                </div>
              </Button>
            </div>
            <div className="max-w-[21.001rem] h-12 self-center flex-grow mt-12">
              <p className="text-base font-light text-[#00172C91]/[0.57] ">
                Don’t have an account yet? <Link href={'/register'} className="text-[#275BC3] font-semibold">Sign Up</Link>
              </p>
            </div>
          </div>
        </form>
      </div>
    </Authlayout>
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [isLoading, errors]);

  return memoizeComponent;
};


export default SignIn;