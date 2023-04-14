import React from 'react';
import Button from '@components/global/button/Button';
import Image from 'next/image';
import Link from 'next/link';

import { TeamCardStyles } from './TeamCard.style';

interface TeamCardTypes {
  id: number;
  name: string;
  occupation: string;
  country: string;
  icon: string;
}

const TeamCard = ({ id, name, occupation, country, icon }: TeamCardTypes) => {
  return (
    <div className={TeamCardStyles.container}>
      <div className={TeamCardStyles.content} style={{ maxWidth: '264px' }}>
        <div className={TeamCardStyles.avatarWraper}>
          <Image
            fill={true}
            src={icon}
            alt="team-image"
            className="object-fit"
          />
        </div>

        <div className={TeamCardStyles.text.wrapper + ' mt-3.5'}>
          <p className={TeamCardStyles.text.name}>{name}</p>
        </div>
        <div className={TeamCardStyles.text.wrapper}>
          <p className={TeamCardStyles.text.occupation}>{occupation}</p>
        </div>
        <div className={TeamCardStyles.text.wrapper}>
          <p className={TeamCardStyles.text.country}>{country}</p>
        </div>
        <div className={TeamCardStyles.buttonWrapper}>
          <Link href={`/teams/${id}/activity`}>
            <Button
              label="Activity"
              style="w-full xs:h-7 xs:text-[0.625rem] xs:py-0 md:text-base flex justify-center items-center md:lg:min-h-[2.75rem]"
            />
          </Link>
          <Button
            isOutlined
            label="Remove"
            style="w-full xs:h-7 xs:text-[0.625rem] xs:py-0 md:text-base flex justify-center items-center md:lg:min-h-[2.75rem]"
          />
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
