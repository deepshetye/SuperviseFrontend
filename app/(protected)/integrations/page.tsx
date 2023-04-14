'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Animate from '@components/Animation';
import { getReq } from '@utils/Requests';
import { SERVER_URL } from 'config';
import { useRouter } from 'next/navigation';

import Card from './Card';

interface IntegrationsEnabled {
  zendesk: boolean;
  googleDocs: boolean;
  googleSheets: boolean;
  github: boolean;
  zoom: boolean;
  figma: boolean;
}

type IUserResponse = {
  id: number;
  integrations: [
    {
      id: number;
      name: string;
      type: keyof IntegrationsEnabled;
      success: boolean;
    }
  ];
};

const Integrations = () => {
  const [loading, setLoading] = useState(true);

  const [integrationsEnabled, setIntegrationsEnabled] = useState({
    zendesk: false,
    googleDocs: false,
    googleSheets: false,
    github: false,
    zoom: false,
    figma: false,
  });
  const [userData, setUserData] = useState<IUserResponse>();
  const router = useRouter();
  const isUserLoggedIn = useMemo(
    () => ({
      user:
        typeof window !== 'undefined'
          ? window.localStorage.getItem('token')
          : false,
    }),
    []
  );
  useEffect(() => {
    if (!isUserLoggedIn.user) {
      router.push('/signin');
    }
  }, [isUserLoggedIn.user, router]);

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data } = await getReq('/user/get');
        const userDataResponse: IUserResponse = data[0];
        setUserData(data[0]);
        data[0]?.integrations.map((integration: any) => {
          if (integration?.type) {
            let integrationsObj: any = integrationsEnabled;
            integrationsObj[integration.type] = true;
            setIntegrationsEnabled({ ...integrationsObj });
          }
        });
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  return (
    <Animate>
      <div className="flex flex-wrap">
        <div
          className="md:w-1/2 lg:w-1/2 sm:w-1/2 pl-5 pr-5 mb-5 gap-6 lg:pl-2 lg:pr-2 "
          style={{ maxWidth: '544px' }}
        >
          <div className="bg-white m-h-64 py-8 px-6  cursor-pointer shadow-md hover:shadow-lg rounded-xl">
            <Card
              title="Figma"
              description="Integrate Figma to get all the activity from google docs"
              icon="/icons/figma.png"
              onClick={() => window.open(`${SERVER_URL}/integrations/figma`)}
              width={44}
              height={44}
              done={integrationsEnabled.figma}
              loading={loading}
            />
          </div>
        </div>
        <div
          className="w-full md:w-1/2 sm:w-1/2 lg:w-1/2 pl-5 gap-6 pr-5 mb-5 lg:pl-2 lg:pr-2"
          style={{ maxWidth: '544px' }}
        >
          <div className="bg-white m-h-64 py-8 px-6  cursor-pointer shadow-md hover:shadow-lg rounded-xl">
            <Card
              title="GitHub"
              description="Integrate GitHub to get all the activity from google docs"
              icon="/icons/github.png"
              onClick={() =>
                window.open(
                  `${SERVER_URL}/integrations/github/auth/${userData?.id}`
                )
              }
              width={35}
              height={35}
              done={integrationsEnabled.github}
              loading={loading}
            />
          </div>
        </div>
        <div
          className="w-full md:w-1/2 sm:w-1/2 lg:w-1/2 pl-5 gap-6 pr-5 mb-5 lg:pl-2 lg:pr-2"
          style={{ maxWidth: '544px' }}
        >
          <div className="bg-white m-h-64 py-8 px-6  cursor-pointer shadow-md hover:shadow-lg rounded-xl">
            <Card
              title="Google Sheets"
              description="Integrate Google Sheets to get all the activity from google sheets"
              icon="/icons/google-sheets.png"
              onClick={() =>
                window.open(`${SERVER_URL}/integrations/google-sheets`, '_self')
              }
              done={integrationsEnabled.googleSheets}
              loading={loading}
              width={35}
              height={35}
            />
          </div>
        </div>

        <div
          className="w-full md:w-1/2 sm:w-1/2 lg:w-1/2 pl-5 gap-6 pr-5 mb-5 lg:pl-2 lg:pr-2"
          style={{ maxWidth: '544px' }}
        >
          <div className="bg-white m-h-64 py-8 px-6  cursor-pointer shadow-md hover:shadow-lg rounded-xl">
            <Card
              title="Google Docs"
              description="Integrate Google Docs to get all the activity from google docs"
              icon="/icons/google-docs.png"
              onClick={() =>
                window.open(`${SERVER_URL}/integrations/google-docs`, '_self')
              }
              width={35}
              height={35}
              done={integrationsEnabled.googleDocs}
              loading={loading}
            />
          </div>
        </div>

        <div
          className="w-full md:w-1/2 sm:w-1/2 lg:w-1/2 pl-5 gap-6 pr-5 mb-5 lg:pl-2 lg:pr-2"
          style={{ maxWidth: '544px' }}
        >
          <div className="bg-white m-h-64 py-8 px-6  cursor-pointer shadow-md hover:shadow-lg rounded-xl">
            <Card
              title="Zoom"
              description="Connect your Zoom account to get all the activity from Zoom"
              icon="/icons/zoomlogo.png"
              onClick={() =>
                window.open(`${SERVER_URL}/integrations/zoom/auth/`, '_self')
              }
              width={35}
              height={35}
              done={integrationsEnabled.zoom}
              loading={loading}
            />
          </div>
        </div>

        <div
          className="w-full md:w-1/2 sm:w-1/2 lg:w-1/2 pl-5 gap-6 pr-5 mb-5 lg:pl-2 lg:pr-2"
          style={{ maxWidth: '544px' }}
        >
          <div className="bg-white m-h-64 py-8 px-6  cursor-pointer shadow-md hover:shadow-lg rounded-xl">
            <Card
              title="Zendesk"
              description="Connect your Zendesk account to get all the activity from Zendesk"
              icon="/icons/zendesk.svg"
              onClick={() =>
                window.open(
                  `${SERVER_URL}/integrations/zendesk/auth/${userData?.id}`
                )
              }
              width={35}
              height={35}
              done={integrationsEnabled.zendesk}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </Animate>
  );
};

export default Integrations;
