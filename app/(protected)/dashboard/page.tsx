'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Animate from '@components/Animation';
import { Loader } from '@components/Loader';
import { getRequest } from '@utils/Requests/apiRequest';
import { RootState } from 'app/GlobalRedux/store';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  setCurrentUserSubscription,
  setSubscriptions,
} from 'app/GlobalRedux/Features/subscriptions/subscriptionsSlice';
import Stripe from 'stripe';
import { getReq } from '@utils/Requests';
const PaywallModal = dynamic(() => import('@components/modals/PaywallModal'));

const ListItem = dynamic(
  () => import('./ListItem').then((mod) => mod.ListItem),
  { ssr: false }
);

const ZoomEventList = dynamic(
  () => import('./ZoomEventList').then((mod) => mod.ZoomEventList),
  { ssr: false }
);

const Page = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingSubscriptionData, setLoadingSubscriptionData] = useState(true);
  const [hasUserAlreadySubscribed, setHasUserAlreadySubscribed] =
    useState(false);
  const [revisions, setRevisions] = useState<any>([]);

  const router = useRouter();
  const dispatch = useDispatch();

  const { isPaywallPopupOpen } = useSelector((state: RootState) => state.popup);

  const isUserLoggedIn = useMemo(
    () => ({
      user:
        typeof window !== 'undefined'
          ? window.localStorage.getItem('token')
          : false,
    }),
    []
  );
  const getRevisions = async () => {
    try {
      setLoading(true);
      const data = await getRequest('/user/get-revisions');
      const revisionList = data;

      console.log(data);

      const sortedDesc = revisionList.sort(
        (objA: any, objB: any) =>
          new Date(objB.files.file_updated_at).getTime() -
          new Date(objA.files.file_updated_at).getTime()
      );
      setRevisions(sortedDesc);
    } catch (err) {
      console.log('err', err);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentUserSubscription = async () => {
    const url: string = '/stripe/user/subscription';
    const response = await getReq(url);
    const currentUserSubscription = response.data.subscription;
    dispatch(setCurrentUserSubscription(currentUserSubscription));
    return currentUserSubscription;
  };

  const getAllSubscriptionPlans = async () => {
    const response = await getReq('/stripe/subscriptions');
    const subscriptions = response.data.subscriptions;
    dispatch(setSubscriptions(subscriptions));
    return subscriptions;
  };

  const loadSubscriptionsData = async () => {
    setLoadingSubscriptionData(true);
    try {
      const allSubscriptions = await getAllSubscriptionPlans();
      const userSubscription = await getCurrentUserSubscription();

      const hasUserAlreadySubscribed = !!allSubscriptions.find(
        (subscription: Stripe.Subscription) =>
          subscription.id === userSubscription
      );
      setHasUserAlreadySubscribed(hasUserAlreadySubscribed);
    } catch (err) {
      console.log('err', err);
    } finally {
      setLoadingSubscriptionData(false);
    }
  };

  useEffect(() => {
    loadSubscriptionsData();
  }, []);

  useEffect(() => {
    if (isUserLoggedIn.user) {
      getRevisions();
    } else {
      router.push('/signin');
    }
  }, [isUserLoggedIn.user, router]);

  return (
    <>
      {isPaywallPopupOpen &&
        !loadingSubscriptionData &&
        !hasUserAlreadySubscribed && <PaywallModal />}
      <Animate>
        <div>
          <div className="flex flex-col px-10 py-10">
            {loading || loadingSubscriptionData ? (
              <Loader />
            ) : (
              // TODO: Sort the revisions in descending order based on time.
              revisions?.length > 0 &&
              revisions?.map((revision: any, key: number) => {
                return (
                  <ListItem
                    key={key}
                    icon={
                      revision?.files?.type === 'github'
                        ? '/icons/github.png'
                        : '/icons/google.png'
                    }
                    title={revision.edited_by_name || revision.userEmail}
                    revision={revision}
                    fileDetails={{
                      ...revision.files,
                    }}
                  />
                );
              })
            )}

            {!revisions?.length && !loading && (
              <h1 className="text-center text-[#717986] text-sm">
                No revisions found
              </h1>
            )}
          </div>
          <div className="flex flex-col px-10">
            <ZoomEventList />
          </div>
        </div>
      </Animate>
    </>
  );
};

export default Page;
