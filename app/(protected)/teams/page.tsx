'use client';

import React, { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import Animate from '@components/Animation';
import AddMemberToTeamModal from '@components/modals/AddMemberToTeamModal';
import MemberDetailViewModal from '@components/modals/MemberDetailViewModal';
import { getReq } from '@utils/Requests';
import { RootState } from 'app/GlobalRedux/store';
import { useRouter } from 'next/navigation';

const TeamCard = lazy(() => import('@components/teams/TeamCard'));

const Teams = () => {
  const [showMemberViewModal, setShowMemberViewModal] =
    useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [teamList, setTeamList] = useState<any>();
  const isOpen = useSelector((state: RootState) => state.modal.isOpen);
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
  const getTeam = async () => {
    try {
      const { data } = await getReq('/team/get');
      setTeamList(data[0].team_members.map((team: any) => ({ ...team.users })));
      setLoading(false);
    } catch (err: any) {
      console.log(err);
    }
  };
  useEffect(() => {
    getTeam();
  }, []);
  return (
    <Animate>
      {isOpen && <AddMemberToTeamModal setShowModal={() => {}} />}

      <div className="grid xs:grid-cols-2 gap-y-3 gap-x-3 xs:gap-x-3 sm:gap-x-3 sm:grid-cols-3 md:gap-x-4 md:grid-cols-4 lg:grid-cols-4 lg:gap-x-12 xl:grid-cols-5 xl:gap-x-8">
        {!loading &&
          React.Children.toArray(
            teamList?.map(
              (team: {
                id: number;
                icon: string;
                full_name: string;
                country: string;
                occupation: string;
              }) => {
                return (
                  <Suspense fallback={<div>Loading...</div>}>
                    <TeamCard
                      id={team?.id}
                      icon={team?.icon}
                      name={team?.full_name}
                      country={team?.country}
                      occupation={team?.occupation}
                    />
                  </Suspense>
                );
              },
            ),
          )}
        {showMemberViewModal && (
          <MemberDetailViewModal setShowModal={setShowMemberViewModal} />
        )}
      </div>
    </Animate>
  );
};

export default Teams;
