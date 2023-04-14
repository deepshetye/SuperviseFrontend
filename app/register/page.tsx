'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import Select from 'react-select';
import { yupResolver } from '@hookform/resolvers/yup';
import { postRequest } from '@utils/Requests/apiRequest';
import { signUpSchema } from '@utils/schemas/signup.schema';
import { message } from 'antd';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import LegacyImage from 'next/legacy/image';
import { useRouter } from 'next/navigation';

const Authlayout = dynamic(() => import('@components/global/AuthLayout'));
const Button = dynamic(() => import('@components/global/button/Button'));
const InputError = dynamic(() => import('@components/global/errors/InputErrors'));

const SignUp = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const options = useMemo(
    () => [{ value: '1-10', label: '1-10' }, { value: '11-50', label: '11-50' }, { value: '51-200', label: '51-200' }, { value: '201-2000', label: '201-2000' }, { value: '2000+', label: '2000+' }],
    [],
  );

  const messagePopUp = useCallback((type: 'success' | 'error', content: String) => {
    messageApi.open({
      type: type,
      content: content,
    });
  }, [messageApi]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signUpSchema),
  });

  const onSubmit = useCallback(async (fields: any) => {
    let formData = { ...fields, 'company_size': fields.company_size.value };
    try {
      setIsLoading(true);
      const { data } = await postRequest('/auth/signup', formData);
      if (data) {
        messagePopUp('success', 'Account Created Successfully');
        router.push('/signin');
      }
    } catch (error: any) {
      message.error(error || 'Something Went Wrong.');
    } finally {
      setIsLoading(false);
    }
  }, [messagePopUp, router]);
  return (
    <>
      {contextHolder}
      <Authlayout>
        <div className="bg-white md:grid md:grid-cols-2  w-screen ">
          <div className="min-h-screen hidden md:w-full md:block relative">
            <LegacyImage
              layout="fill"
              objectFit="cover"
              alt="background"
              src="/icons/auth-bg.svg"
              loading='lazy'
            />
            <div className="h-[199.11px] w-full px-32 pt-40">
              <LegacyImage
                layout="responsive"
                objectFit="contain"
                width={290}
                height={199.1}
                alt="demo"
                src="/icons/screens.png"
                loading='lazy'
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
          <div className="bg-white w-full lg:px-[11.5rem] items-center">
            <div className="mt-24 flex justify-center">
              <div className="rounded-full border-2 border-black/10 w-20 h-20 flex justify-center items-center mb-5">
                <div className="w-9 h-9 relative ">
                  <Image fill alt="demo" src="/icons/logo.svg" loading='lazy' />
                </div>
              </div>
            </div>

            <div className="w-full text-center flex flex-col justify-center">
              <div className="max-w-[21.001rem] self-center">
                <h2 className="text-3xl text-center mb-2.5">
                  Welcome to Supervise
                </h2>
                <p className="text-[#00172C91]/[0.57] text-base  max-w-[24rem] mb-12 text-center">
                  Find your email or change your password with few clicks
                </p>

                <label className="relative block my-3">
                  <input
                    className="h-12 placeholder:text-slate-400 text-xs block px-3.5 pt-1 focus-visible:bg-white bg-[#F9FAFE] w-full  border border-black/10 rounded-md  focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 sm:text-sm mt-2 invalid:ring-offset-red-500 invalid:ring-1"
                    placeholder="Full name"
                    type="text"
                    maxLength={48}
                    {...register('full_name')}
                  />
                </label>
                <InputError text={errors?.full_name?.message?.toString() || ''} />

                <label className="relative block my-3">
                  <input
                    className="h-12 placeholder:text-slate-400 text-xs block px-3.5 pt-1 focus-visible:bg-white bg-[#F9FAFE] w-full  border border-black/10 rounded-md  focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 sm:text-sm mt-2 invalid:ring-offset-red-500 invalid:ring-1"
                    placeholder="Company Name"
                    type="text"
                    maxLength={36}
                    {...register('company_name')}
                  />
                </label>
                <InputError
                  text={errors.company_name?.message?.toString() || ''}
                />

                <label className="relative block my-3">
                  <input
                    className="h-12 placeholder:text-slate-400 text-xs block px-3.5 pt-1 focus-visible:bg-white bg-[#F9FAFE] w-full  border border-black/10 rounded-md  focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 sm:text-sm mt-2 invalid:ring-offset-red-500 invalid:ring-1"
                    placeholder="Work Email"
                    type="email"
                    {...register('email')}
                  />
                </label>
                <InputError text={errors.email?.message?.toString() || ''} />

                <label className="relative block my-3">
                  <input
                    className="h-12 placeholder:text-slate-400 text-xs block px-3.5 pt-1 focus-visible:bg-white bg-[#F9FAFE] w-full  border border-black/10 rounded-md  focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 sm:text-sm mt-2 invalid:ring-offset-red-500 invalid:ring-1"
                    placeholder="Phone Number"
                    type="tel"
                    {...register('phone_number')}
                  />
                  <InputError
                    text={errors.phone_number?.message?.toString() || ''}
                  />
                </label>

                <label className="relative block my-3">
                  <input
                    className="h-12 placeholder:text-slate-400 text-xs block px-3.5 pt-1 focus-visible:bg-white bg-[#F9FAFE] w-full  border border-black/10 rounded-md  focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 sm:text-sm mt-2 invalid:ring-offset-red-500 invalid:ring-1"
                    placeholder="Password"
                    type="password"
                    {...register('password')}
                  />
                  <InputError
                    text={errors.password?.message?.toString() || ''}
                  />
                </label>

                <Controller
                  render={({ field }) => (
                    <Select
                      options={options}
                      {...field}
                      styles={{
                        valueContainer: (base) => ({
                          ...base,
                          height: '3rem',
                          textAlign: 'left',
                          fontSize: '14px',
                          padding: '0px 14px',
                          backgroundColor: '#F9FAFE',
                          ':focus-visible': {
                            backgroundColor: '#FFF',
                          },
                        }),
                        indicatorsContainer: (base) => ({
                          ...base,
                          height: '3rem',
                          backgroundColor: '#F9FAFE',
                        }),
                        placeholder: (base) => ({
                          ...base,
                          fontSize: '14px',
                          color: 'rgb(148 163 184)',
                          fontWeight: 400,
                          textAlign: 'left',
                        }),
                        container: (base) => ({
                          ...base,
                          backgroundColor: '#F9FAFE',
                          marginTop: '8px',
                        }),
                      }}
                      placeholder="Number of Employees"
                    />
                  )}
                  control={control}
                  name="company_size"
                />

                <InputError
                  text={errors.company_size?.message?.toString() || ''}
                />

                <label className="relative block my-3">
                  <input
                    className="h-12 placeholder:text-slate-400 text-xs block px-3.5 pt-1 focus-visible:bg-white bg-[#F9FAFE] w-full  border border-black/10 rounded-md  focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 sm:text-sm mt-2 invalid:ring-offset-red-500 invalid:ring-1"
                    placeholder="Company Website"
                    type="url"
                    {...register('company_website')}
                  />
                </label>
                <InputError
                  text={errors.company_website?.message?.toString() || ''}
                />

                <div className="mb-10" />

                <Button
                  style="w-full bg-[#275BC3] disabled:bg-[#275BC3]/[0.5] border-0 h-12"
                  label=""
                  isOutlined={false}
                  isRounded={false}
                  disabled={isLoading}
                  type="submit"
                  onClick={handleSubmit(onSubmit)}
                >
                  {isLoading ? <h1>Loading</h1> : <p className="text-white text-base text-center font-semibold mt-0.5 mb-5">
                    Sign Up
                  </p>}

                </Button>
              </div>
            </div>
          </div>
        </div>
      </Authlayout>
    </>
  );
};

export default SignUp;
