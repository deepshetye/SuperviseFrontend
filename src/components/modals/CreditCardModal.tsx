import { useState } from 'react';
import OutsideClickHandler from 'react-outside-click-handler';
import { useDispatch, useSelector } from 'react-redux';
import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { postRequest } from '@utils/Requests/apiRequest';
import {
  closeCreditCardPopup,
  closePaywallPopup,
} from 'app/GlobalRedux/Features/popup/popupSlice';
import { RootState } from 'app/GlobalRedux/store';
import Image from 'next/image';
import Stripe from 'stripe';

const CreditCardPopup = () => {
  const subscriptions = useSelector(
    (state: RootState) => state.subscription.subscriptions,
  );

  const [subscriptionPlan, setSubscriptionPlan] = useState<any>(
    subscriptions[0],
  );
  const dispatch = useDispatch();

  const stripe = useStripe();
  const elements = useElements();

  const { isCreditCardPopupOpen } = useSelector(
    (state: RootState) => state.popup,
  );

  const handleClose = () => {
    dispatch(closePaywallPopup());
    dispatch(closeCreditCardPopup());
  };

  const createSubscription = async () => {
    try {
      const paymentMethod = await stripe?.createPaymentMethod({
        card: elements?.getElement('cardNumber')!,
        type: 'card',
      });

      const url: string = '/stripe/subscribe';
      const data = await postRequest(
        url,
        {
          paymentMethod: paymentMethod?.paymentMethod?.id,
          subscriptionPlan: subscriptionPlan.id,
        },
        `Bearer ${localStorage.getItem('token')}`,
      );

      const confirm = await stripe?.confirmCardPayment(data.clientSecret);
      if (confirm?.error) return alert('Payment unsuccessful!');
      alert('Payment Successful! Subscription active.');
      handleClose();
    } catch (err: any) {
      console.error(err);
      alert('Payment failed! ' + err.message);
    }
  };

  const subscriptionPlanChangeHandler = (subscription: Stripe.Subscription) => {
    setSubscriptionPlan(subscription);
  };

  return (
    <>
      {isCreditCardPopupOpen && (
        <div className="fixed top-0 left-0 w-screen h-screen backdrop-blur-sm bg-slate-50 bg-opacity-5 z-50 flex items-center justify-center">
          <div
            className="absolute top-0 left-0 w-full blur-sm h-full bg-black opacity-50"
            onClick={() => handleClose()}
          />
          <OutsideClickHandler onOutsideClick={() => handleClose()}>
            <div
              className={
                'bg-white w-[92vw] md:w-[70vw] md:flex-row sm:flex-col xs:flex-col xxs:flex-col max-xxs:flex-col rounded-md md:overflow-x-hidden flex max-h-screen overflow-auto shadow-xl relative z-10'
              }
            >
              <div className="w-full md:w-1/2 my-8 md:my-8  px-3 md:px-8">
                <div
                  onClick={() => dispatch(closeCreditCardPopup())}
                  className="flex text-slate-700 w-32 hover:text-blue-500 md:text-left md:text-md mb-12 cursor-pointer"
                >
                  <Image
                    src={'icons/back.svg'}
                    width={7}
                    height={13}
                    alt="Back"
                    className="mr-2"
                  />
                  Checkout
                </div>
                <div className="">
                  <p>1. Choose your billing</p>
                  {subscriptions.length ? (
                    subscriptions.map((subscription: any) => (
                      <div
                        key={subscription.id}
                        className="flex items-start my-4 px-8 py-5 border-[#0075FF] border rounded-lg"
                      >
                        <input
                          className="mt-1 w-4 h-4 rounded-full"
                          type="radio"
                          name={subscription.name}
                          value={subscription.name}
                          checked={subscriptionPlan.name === subscription.name}
                          onChange={() =>
                            subscriptionPlanChangeHandler(subscription)
                          }
                        />
                        <div className="flex flex-col">
                          <label className="text-15 font-medium ml-4">
                            {subscription.name}
                          </label>
                          <label className="text-sm text-[#0075FF] font-medium ml-4">
                            {`$${
                              subscription.default_price.unit_amount / 100
                            }/month`}
                          </label>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div>Loading Subscription Plans...</div>
                  )}
                  <div>
                    <p>2. Card Details</p>
                    <div className="grid grid-cols-4 gap-4 xxs:gap-1 max-xxs:gap-1 mt-3 pb-8">
                      <div className="col-span-2">
                        <CardNumberElement
                          className={
                            'p-3 xxs:pr-0 border mt-1 outline-none rounded-lg xxs:px-2 max-xxs:px-1 max-xxs:text-[0.5rem] px-4 w-full sm:text-[1rem] xxs:text-xs text-sm'
                          }
                        />
                      </div>
                      <div className="col-span-1">
                        <CardCvcElement
                          className={
                            'p-3 xxs:pr-0 border mt-1 outline-none rounded-lg xxs:px-2 max-xxs:px-1 max-xxs:text-[0.5rem] px-4 w-full sm:text-[1rem] xxs:text-xs text-sm'
                          }
                        />
                      </div>
                      <div className="col-span-1">
                        <CardExpiryElement
                          className={
                            'p-3 xxs:pr-0 border mt-1 outline-none rounded-lg xxs:px-2 max-xxs:px-1 max-xxs:text-[0.5rem] px-4 w-full sm:text-[1rem] xxs:text-xs text-sm'
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 md:flex flex-col sm:py-3 xs:py-3 xxs:py-3 max-xxs:py-3 justify-center items-start relative">
                <button
                  onClick={() => handleClose()}
                  className="bg-red p-2 bg-slate-300 sm:hidden xs:hidden xxs:hidden max-xxs:hidden rounded-full absolute right-3 top-3 cursor-pointer"
                >
                  <Image
                    alt="Close Button Cross"
                    src="/modalImages/cross.png"
                    height={10}
                    width={10}
                  />
                </button>
                <div className="md:px-8 sm:px-1 xxs:px-2 max-xxs:px-2">
                  <div className="flex items-end sm:w-full  ">
                    <div>
                      <h3 className="text-2xl mb-5 sm:text-center md:text-left sm:w-[85vw] xs:text-center xs:w-[89vw] ">
                        Upgrade to Pro
                      </h3>
                      <div className="md:flex-col sm:flex-row sm:flex md:px-0 sm:px-3 sm:flex-wrap md:justify-start sm:justify-center xs:flex-row xs:flex xs:flex-wrap xs:justify-center">
                        <div className="flex align-top">
                          <Image
                            src={'/icons/check.svg'}
                            width={20}
                            height={20}
                            alt="Check"
                          />
                          <p className="mt-0.5 ml-2 sm:text-sm xs:text-xs">
                            Realtime Activity of team
                          </p>
                        </div>
                        <div className="flex align-top md:mx-0 sm:mx-3 xs:mx-1">
                          <Image
                            src={'/icons/check.svg'}
                            width={20}
                            height={20}
                            alt="Check"
                          />
                          <p className="mt-0.5 ml-2 sm:text-sm xs:text-xs">
                            Integrate different sources
                          </p>
                        </div>
                        <div className="flex align-top">
                          <Image
                            src={'/icons/check.svg'}
                            width={20}
                            height={20}
                            alt="Check"
                          />
                          <p className="mt-0.5 ml-2 sm:text-sm xs:text-xs">
                            Get activity notifications
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center mt-5 xs:ml-3">
                        <input id="termsConditions" type="checkbox" />
                        <label
                          className="text-md text-gray-500 ml-2 xs:text-xs max-xxs:text-xs"
                          htmlFor="termsConditions"
                        >
                          {' '}
                          I agree to{' '}
                          <span className="text-blue-700">
                            Terms of Service
                          </span>{' '}
                          and{' '}
                          <span className="text-blue-700">Privacy Policy</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col px-8 pt-4 w-full">
                  <div className="flex justify-between items-center my-5">
                    <label
                      className="text-lg text-gray-500 ml-2"
                      htmlFor="termsConditions"
                    >
                      Total
                    </label>
                    <label
                      className="text-lg text-gray-700 mr-8"
                      htmlFor="termsConditions"
                    >
                      {`$${subscriptionPlan?.default_price?.unit_amount / 100}`}
                    </label>
                  </div>
                  <button
                    className="flex items-center justify-center bg-blue-600 text-sm font-medium w-full h-12 rounded-xl text-blue-50 hover:bg-blue-700 shadow-xl shadow-blue-200"
                    onClick={createSubscription}
                  >
                    <label
                      className="text-lg text-white"
                      htmlFor="termsConditions"
                    >
                      Checkout
                    </label>
                  </button>
                </div>
              </div>
            </div>
          </OutsideClickHandler>
        </div>
      )}
    </>
  );
};
export default CreditCardPopup;
