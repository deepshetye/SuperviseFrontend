import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Button = ({
  text,
  icon,
  active,
  link,
  linkStyle,
  labelStyle = '',
}: {
  text: string;
  icon: string;
  active?: boolean;
  link: string;
  linkStyle?: string;
  labelStyle?: string;
}) => {
  return (
    <Link
      href={link}
      className={
        `bg-[${
          active ? '#0075FF' : 'transparent'
        }] w-[189px] h-[39px] rounded-md px-8 flex justify-start items-center cursor-pointer ` +
        linkStyle
      }
    >
      <Image
        width={20}
        height={20}
        alt="home"
        src={active ? icon.replace('.svg', '-active.svg') : icon}
        style={{
          objectFit: 'contain',
        }}
      />
      <p
        className={
          `${
            active ? 'text-white' : 'text-[#717986]'
          } font-bold text-sm pl-2 ` + labelStyle
        }
      >
        {text}
      </p>
    </Link>
  );
};

const Sidebar = () => {
  const path = usePathname();

  return (
    <div className="w-full px-8 py-8 border-r-2 min-h-[100vh] sticky left-0 top-0 bottom-0">
      <Image
        src={'/logo.png'}
        width={150}
        height={29.88}
        alt="logo"
        className="object-contain"
      />

      <div className="flex flex-col gap-4 mt-10 min-h-[85vh]">
        <Button
          text="Dashboard"
          icon="/icons/home.svg"
          active={path === '/dashboard'}
          link="/dashboard" // <--- This is the new line
        />
        <Button
          text="Team"
          icon="/icons/team.svg"
          active={path === '/teams'}
          link="/teams"
        />

        <Button
          text="Integrations"
          icon="/icons/integrations.svg"
          active={path === '/integrations'}
          link="/integrations"
        />

        <Button
          text="Subscriptions"
          icon="/icons/integrations.svg"
          active={path === '/subscriptions'}
          link="/subscriptions"
        />

        <div className="grow" />

        <Button
          text="Settings"
          icon="/icons/settings.svg"
          active={path === '/settings'}
          link="/settings"
          labelStyle={path !== '/settings' ? 'text-[#3C557A]' : 'text-white'}
          linkStyle={path === '/settings' ? 'bg-[#0075FF]' : 'bg-[#001139]/5'}
        />
      </div>
    </div>
  );
};

export default Sidebar;
