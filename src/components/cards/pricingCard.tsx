import Image from 'next/image';

interface PricingCardProps {
  subscription: any;
  active: boolean;
}

const PricingCard = ({ subscription, active }: PricingCardProps) => {
  return (
    <div className="w-1/4 md:w-1/3 sm:w-1/2 sm:py-3 xs:py-3 xxs:py-3 max-xxs:py-3 shadow-xl">
      <div className="md:px-8 sm:px-1 xxs:px-2 max-xxs:px-2">
        <div className="flex items-end sm:w-full  ">
          <div>
            <h3 className="text-2xl mb-5 sm:text-center md:text-left xs:text-center">
              {subscription.name}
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
          </div>
        </div>
      </div>

      <div className="flex flex-col px-8 pt-4 w-full">
        <div className="flex justify-between items-center my-5">
          <label
            className="text-lg text-gray-500 ml-2"
            htmlFor="termsConditions"
          >
            Price
          </label>
          <label
            className="text-lg text-gray-700 mr-8"
            htmlFor="termsConditions"
          >
            {`$${subscription?.default_price?.unit_amount / 100}`}
          </label>
        </div>
        {active && (
          <div className="flex items-center justify-center bg-blue-600 text-sm font-medium w-full h-12 text-blue-50 ">
            Active Subscription
          </div>
        )}
      </div>
    </div>
  );
};
export default PricingCard;
