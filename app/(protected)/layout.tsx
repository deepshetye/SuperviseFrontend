'use client';

import Header from '@components/global/Header';
import Sidebar from '@components/global/Sidebar';

import '../../styles/globals.css';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/*           
        <head /> will contain the components returned by the nearest parent
        head.tsx. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head />
      <body>
        <div className="flex">
          <div className="w-30 mr-10 md:block hidden">
            <Sidebar />
          </div>
          <div className="w-full md:ml-14 md:pr-20 px-3">
            <Header />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
