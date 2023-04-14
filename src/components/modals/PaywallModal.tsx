import React, { useEffect } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';
import { useDispatch, useSelector } from 'react-redux';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import {
  closePaywallPopup,
  openCreditCardPopup,
} from 'app/GlobalRedux/Features/popup/popupSlice';
import { RootState } from 'app/GlobalRedux/store';
import Image from 'next/image';

import CheckoutPopup from './CheckoutModal';
import CreditCardPopup from './CreditCardModal';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);

const PaywallModal = () => {
  const dispatch = useDispatch();
  const { isCreditCardPopupOpen, isPaywallPopupOpen, isCheckoutPopupOpen } =
    useSelector((state: RootState) => state.popup);
  const handleClose = () => {
    dispatch(closePaywallPopup());
  };
  useEffect(() => {}, [isPaywallPopupOpen]);

  return (
    <>
      {isCreditCardPopupOpen ? (
        <Elements stripe={stripePromise}>
          <CreditCardPopup />
        </Elements>
      ) : isCheckoutPopupOpen ? (
        <CheckoutPopup />
      ) : (
        <div className="backdrop-blur-sm fixed h-screen w-full top-0 left-0 z-50 bg-black/[.3] flex justify-center items-center">
          <OutsideClickHandler onOutsideClick={() => handleClose()}>
            <div className="bg-white w-[92vw] md:w-[70vw] rounded-md overflow-hidden flex">
              <div className="w-full md:w-1/2 my-8 md:my-20 px-3 md:px-12">
                <div className="text-lg text-center md:text-left md:text-xl font-semibold">
                  Unlock complete access
                </div>
                <div className="text-xs md:text-sm text-center md:text-left mt-1 md:mt-1.5 text-[#362E2C]">
                  Start looking at your team activity with{' '}
                  <span className="text-[#0075FF] font-semibold">
                    Supervise
                  </span>
                </div>

                <div className="flex mt-6 justify-start items-center">
                  <Image
                    alt="analytics image"
                    src="/modalImages/analytics.png"
                    height={25}
                    width={25}
                  />
                  <div className="ml-4 text-sm font-medium">
                    Realtime Activity of team
                  </div>
                </div>

                <div className="flex mt-3 md:mt-8 justify-start items-center">
                  <Image
                    alt="analytics image"
                    src="/modalImages/integrate.png"
                    height={25}
                    width={25}
                  />
                  <div className="ml-4 text-sm font-medium">
                    Integrate different sources
                  </div>
                </div>

                <div className="flex mt-3 md:mt-8 justify-start items-center">
                  <Image
                    alt="analytics image"
                    src="/modalImages/notification.png"
                    height={25}
                    width={25}
                  />
                  <div className="ml-4 text-sm font-medium">
                    Get notified with each activity
                  </div>
                </div>

                <hr className="my-3 md:my-6" />

                <button
                  onClick={() => dispatch(openCreditCardPopup())}
                  className="bg-[#0075FF] text-white p-3 text-sm md:text-base font-medium w-full rounded-md  active:shadow-none shadow-lg"
                >
                  Try Supervise for Free!
                </button>
              </div>

              <div className="hidden md:w-1/2 bg-[#0075FF] md:flex justify-center items-center relative">
                <button
                  onClick={() => dispatch(closePaywallPopup())}
                  className="bg-white p-2 rounded-full absolute right-3 top-3 cursor-pointer"
                >
                  <Image
                    alt="Close Button Cross"
                    src="/modalImages/cross.png"
                    height={10}
                    width={10}
                  />
                </button>

                <Image
                  alt="PaywallModalImage"
                  src="/modalImages/PaywallModalImage.svg"
                  height={350}
                  width={350}
                />
              </div>
            </div>
          </OutsideClickHandler>
        </div>
      )}
    </>
  );
};

export default PaywallModal;
