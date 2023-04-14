import React from 'react';
import Head from 'next/head';

// import { PersistGate } from 'redux-persist/integration/react';
import { Providers } from './GlobalRedux/provider';

import '../styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';

const RootLayout = ({ children }: any) => {
  return (
    <>
      <Head>
        <title>Supervise</title>
        <meta name="description" content="Supervise Content" />
        <link rel="icon" href="/favicon.png" />
      </Head>
      <Providers>{children}</Providers>
      {/* <Script strategy="lazyOnload" src="//js-eu1.hs-scripts.com/26093200.js" /> */}
    </>
  );
};

export default RootLayout;
