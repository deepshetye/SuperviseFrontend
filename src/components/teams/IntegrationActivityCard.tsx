import { useCallback } from 'react';
import { month } from '@utils/helpers';
import { MemberRevisionsType } from 'app/(protected)/teams/[team_member_id]/activity/page';
import Image from 'next/image';
import Link from 'next/link';

interface IntegrationCardProps {
  title: string;
  icon: string;
  revisions: MemberRevisionsType[] | null;
  alternate?: boolean;
}

export const IntegrationActivityCard: React.FC<IntegrationCardProps> = ({
  title,
  icon,
  revisions,
  alternate = false,
}) => {
  const renderRevisionItems = useCallback(() => {
    return revisions?.map((revision, index) => {
      const updatedAt = new Date(revision.files?.file_updated_at);
      return (
        <div
          className="text-sm border-b py-2"
          key={`${revision.files.id}-${index}`}
        >
          {!alternate && (
            <>
              Recently made changes in {title} on {month[updatedAt.getMonth()]}{' '}
              {updatedAt.getDate()}.{' '}
            </>
          )}
          {alternate && 'checkout your upcoming schedule zoom meetings'}

          <Link
            href="/teams/activity/memberActivity"
            className="text-[#0075FF]"
          >
            See changes
          </Link>
        </div>
      );
    });
  }, [revisions, title, alternate]);
  return (
    <div className="bg-white p-4 rounded-lg">
      <div className="flex mb-2 items-center">
        <Image
          alt="Search Icon"
          src={icon}
          height={30}
          width={30}
          className="object-contain"
        />
        <div className="text-xl font-semibold ml-2">{title}</div>
      </div>

      {renderRevisionItems()}
    </div>
  );
};
