import { useMemo } from 'react';
import moment from 'moment';
import Image from 'next/image';

export const ListItem = ({
  title,
  fileDetails,
  icon,
  revision,
}: {
  title: string;
  fileDetails: {
    name: string;
    file_updated_at: string;
    type: string;
  };
  icon: string;
  revision: any;
}) => {
  const timeAgo = useMemo(
    () => moment(fileDetails?.file_updated_at).fromNow(),
    [fileDetails?.file_updated_at]
  );
  return (
    <div className="flex flex-row gap-4 border-b-2 pb-4 mb-10">
      <div className="h-200 flex items-center">
        <Image width={30} height={30} src="/icons/user.png" alt="user" />
      </div>

      <div>
        <h1 className="font-bold text-sm">{title}</h1>

        <div className="flex gap-2">
          <Image
            width={10}
            height={10}
            src={icon}
            alt="user"
            className="object-contain"
          />

          <p className="text-[#717986] text-xs">
            {fileDetails.type == 'github'
              ? revision.changes
              : `Recently made changes in ` + fileDetails.type == 'spreadsheet'
              ? 'Google Sheets'
              : 'Google Docs'}

            {` (${fileDetails.name}) `}
            {timeAgo}
          </p>
        </div>
      </div>
    </div>
  );
};
