'use client';

import { Loader } from '@components/Loader';
import PricingCard from '@components/cards/pricingCard';
import { getReq } from '@utils/Requests';
import { useEffect, useState } from 'react';

function SubscriptionsPage() {
  const [loading, setLoading] = useState(false);
  const [subscriptions, setSubscriptions] = useState([]);
  const [currentUserSubscription, setCurrentUserSubscription] = useState('');

  useEffect(() => {
    async function getSubscriptionData() {
      setLoading(true);
      try {
        const getAllScubscriptionsURL: string = '/stripe/user/subscription';
        const getAllScubscriptionsRequest = getReq(getAllScubscriptionsURL);

        const getCurrentUserSubscriptionURL: string = '/stripe/subscriptions';
        const getCurrentUserSubscriptionRequest = getReq(
          getCurrentUserSubscriptionURL
        );

        const response = await Promise.all([
          getAllScubscriptionsRequest,
          getCurrentUserSubscriptionRequest,
        ]);

        setSubscriptions(response[1].data.subscriptions);
        setCurrentUserSubscription(response[0].data.subscription);
      } catch (err: any) {
        console.log('error', err);
      } finally {
        setLoading(false);
      }
    }
    getSubscriptionData();
  }, []);

  return loading ? (
    <div className="h-full w-full flex items-center justify-center">
      <Loader />
    </div>
  ) : (
    <div className="flex flex-wrap">
      {subscriptions?.map((subscription: any) => (
        <PricingCard
          key={subscription.id}
          subscription={subscription}
          active={subscription.id === currentUserSubscription}
        />
      ))}
    </div>
  );
}

export default SubscriptionsPage;
