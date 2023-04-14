import OutsideClickHandler from 'react-outside-click-handler';
import { useDispatch, useSelector } from 'react-redux';
import Member from '@components/teams/Member';
import members from '@utils/data/members.json';
import { message } from 'antd';
import { resetSelectedMembers } from 'app/GlobalRedux/Features/member/memberSlice';
import { closeModal } from 'app/GlobalRedux/Features/modal/modalSlice';
import { RootState } from 'app/GlobalRedux/store';
import Image from 'next/image';

interface AddMemberToTeamModalProps {
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const AddMemberToTeamModal: React.FC<AddMemberToTeamModalProps> = () => {
  const { selectedMembers } = useSelector((state: RootState) => state.members);
  const dispatch = useDispatch();
  const handleAddMembers = () => {
    message.success('Added Successfully.');
    dispatch(closeModal());
    dispatch(resetSelectedMembers());
  };
  return (
    <div className="backdrop-blur-sm fixed h-screen w-full top-0 left-0 z-50 bg-black/[.3] flex justify-center items-center">;
      <OutsideClickHandler onOutsideClick={() => dispatch(closeModal())}>
        <div className="bg-white w-[92vw] md:w-[30vw] rounded-xl overflow-hidden flex">
          <div className="my-4 md:my-8 px-6 md:px-9 w-full">
            <div className="flex justify-between">
              <p className="text-base font-semibold">
                Add members to your team
              </p>

              <button
                onClick={() => dispatch(closeModal())}
                className="bg-white p-2 rounded-full cursor-pointer"
              >
                <Image
                  alt="Close Button Cross"
                  src="/modalImages/cross.png"
                  height={14}
                  width={14}
                />
              </button>
            </div>

            <div className="text-sm my-2 md:my-6 flex border-b-2 border-[#0075FF] pb-2 mt-2 md:mt-6 text-[#362E2C]">
              <Image
                alt="Search Icon"
                src="/modalImages/searchIcon.png"
                height={14}
                width={14}
                className="object-contain"
              />

              <input
                value={'Arslan Ali'}
                className="w-full text-sm text-[#0075FF] focus:outline-none px-3.5"
              />
            </div>

            <div className="max-h-[34vh] overflow-y-auto mb-3 md:mb-7">
              {members.map((ele) => (
                <>
                  <Member name={ele.name} title={ele.role} id={ele.id} />
                </>
              ))}
            </div>

            <div className="flex">
              <button className="bg-[#EFF3F9] mr-3 w-[35%] md:w-[45%] text-[#2C2C2C] text-sm md:text-base md:p-3 font-medium rounded-md border-black/10 border active:border-black/30  active:bg-[#EFF3F9]/80">
                Cancel
              </button>

              <button onClick={handleAddMembers} disabled={selectedMembers.length === 0} className={`${selectedMembers.length ? 'bg-[#0075FF]' : 'bg-slate-400'} text-white p-3 text-sm md:text-bsae font-medium w-[65%] md:w-[55%] rounded-md  active:shadow-md shadow-lg`}>
                Add Selected ({selectedMembers.length && selectedMembers.length})
              </button>
            </div>
          </div>
        </div>
      </OutsideClickHandler>
    </div>
  );
};

export default AddMemberToTeamModal;
