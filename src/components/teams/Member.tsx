import { useDispatch } from 'react-redux';

import { toggleMember } from '../../../app/GlobalRedux/Features/member/memberSlice';

interface MemberProps {
  name: string;
  title: string;
  id: string
}

const Member: React.FC<MemberProps> = ({ name, title, id }) => {
  const dispatch = useDispatch();

  const handleSelectMember = () => {
    dispatch(toggleMember(id));
  };

  return (
    <div className="flex w-full border-b pt-3 md:pt-6 pb-3 p items-center">
      <div className="h-9 w-9 bg-gray-500 rounded-full" />
      <div>
        <div className="ml-4 text-sm font-medium">{name}</div>
        <div className="ml-4 text-gray-400 text-xs font-medium">
          {title}
        </div>
      </div>
      <div className="ml-auto mr-3">
        <input
          type="checkbox"
          className="cursor-pointer"
          onChange={() => handleSelectMember()}
        />
      </div>
    </div>
  );
};

export default Member;
