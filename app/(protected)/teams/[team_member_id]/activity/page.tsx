'use client';

import React, {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { IntegrationActivityCard } from '@components/teams/IntegrationActivityCard';
import MemberActivityGraph from '@components/teams/MemberActivityGraph';
import { month } from '@utils/helpers';
import { getRequest } from '@utils/Requests/apiRequest';
import { FilesInterface, FileTypeEnum, UserInterface } from '@utils/types';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const AddMemberToTeamModal = lazy(
  () => import('@components/modals/AddMemberToTeamModal'),
);
const MemberDetailViewModal = lazy(
  () => import('@components/modals/MemberDetailViewModal'),
);

type ActivityPageProps = {
  params: { team_member_id: string };
};

export type MemberRevisionsType = {
  files: FilesInterface;
};

type MemberData = Pick<UserInterface, 'full_name'>;

const Activity = ({ params: { team_member_id } }: ActivityPageProps) => {
  const [showAddMemberModal, setShowAddMemberModal] = useState<boolean>(false);
  const [showMemberViewModal, setShowMemberViewModal] =
    useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [memberRevisions, setMemberRevisions] = useState<
  MemberRevisionsType[] | null
  >(null);
  const [selectedFilterDate, setSelectedFilterDate] = useState<string | null>(
    null,
  );
  const [memberData, setMemberData] = useState<MemberData | null>(null);
  const router = useRouter();
  const isUserLoggedIn = useMemo(
    () => ({
      user:
        typeof window !== 'undefined'
          ? window.localStorage.getItem('token')
          : false,
    }),
    [],
  );
  useEffect(() => {
    if (!isUserLoggedIn.user) {
      router.push('/signin');
    }
  }, [isUserLoggedIn.user, router]);

  const getTeamMemberRevisions = async (id: string) => {
    try {
      const data: MemberRevisionsType[] = await getRequest(
        `/team/get-member-revisions/${id}`,
      );
      setMemberRevisions(data);
      setIsLoading(false);
    } catch (err: any) {
      console.log(err);
    }
  };
  const getTeamMember = async (id: string) => {
    try {
      const data = await getRequest(`/team/get-member/${id}`);
      setMemberData(data);
      setIsLoading(false);
    } catch (err: any) {
      console.log(err);
    }
  };
  useEffect(() => {
    if (team_member_id) {
      getTeamMember(team_member_id);
      getTeamMemberRevisions(team_member_id);
    }
  }, [team_member_id]);

  const getRevisionActivities = useCallback(
    (fileType: FileTypeEnum) => {
      return (
        memberRevisions &&
        memberRevisions.filter(
          (revision: any) => revision.files.type === fileType,
        )
      );
    },
    [memberRevisions],
  );
  const uniqueFilterDays = useMemo(() => {
    const uniqueDays: Date[] = [];
    memberRevisions?.forEach((revision: any) => {
      const updatedAt = new Date(revision.files?.file_updated_at);
      if (
        !uniqueDays?.find((d) => d.toDateString() === updatedAt.toDateString())
      ) {
        uniqueDays.push(updatedAt);
      }
    });
    if (uniqueDays?.[0]?.toISOString())
      setSelectedFilterDate(uniqueDays?.[0]?.toISOString());
    return uniqueDays;
  }, [memberRevisions]);
  return (
    <>
      <Suspense fallback={null}>
        {showAddMemberModal && (
          <AddMemberToTeamModal setShowModal={setShowAddMemberModal} />
        )}
        {showMemberViewModal && (
          <MemberDetailViewModal setShowModal={setShowMemberViewModal} />
        )}
      </Suspense>

      <div className="flex justify-between items-center">
        <div className="w-full flex items-center">
          <div
            onClick={() => router.back()}
            className="py-3 px-2 cursor-pointer"
          >
            <Image
              alt="Search Icon"
              src="/icons/backIcon.png"
              height={10}
              width={10}
              className="object-contain"
            />
          </div>

          <div className="h-8 w-8 ml-3 bg-slate-500 rounded-full" />

          <div className="font-semibold text-base ml-2">
            {memberData?.full_name}
          </div>
        </div>

        <select
          className="py-2 pl-4 font-medium cursor-pointer border-r-[16px] border-[#F4F8F7] bg-[#F4F8F7] text-[#263048] text-sm rounded-md"
          onChange={(e) => setSelectedFilterDate(e.target.value)}
        >
          {!isLoading &&
            uniqueFilterDays?.map((date: Date, index: number) => {
              const dateObj = new Date(date);
              return (
                <option key={index} value={date.toISOString()}>
                  {dateObj.getDate()} {month[dateObj.getMonth()]}{' '}
                  {dateObj.getFullYear()}
                </option>
              );
            })}
        </select>
      </div>

      <div className="border p-3 mt-4 rounded-md">
        <div className="text-lg font-semibold">Daily Activity</div>
        <div className="text-xs text-gray-500">In hours</div>

        <div className="h-[250px] w-full">
          {selectedFilterDate && memberRevisions && (
            <MemberActivityGraph
              selectedDate={selectedFilterDate}
              data={memberRevisions}
            />
          )}
        </div>
      </div>

      <div className="mt-5">
        <div className="">Integrations</div>

        <div className="mt-2 grid grid-cols-2 gap-3">
          {!isLoading && (
            <>
              <IntegrationActivityCard
                title="Google Docs"
                icon="/icons/google-docs.png"
                revisions={getRevisionActivities(FileTypeEnum.DOCUMENT)}
              />
              <IntegrationActivityCard
                title="Google Sheets"
                icon="/icons/google-sheets.png"
                revisions={getRevisionActivities(FileTypeEnum.SPREADSHEET)}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Activity;
