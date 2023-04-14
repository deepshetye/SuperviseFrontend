import OutsideClickHandler from 'react-outside-click-handler';
import menuItems from '@utils/data/menuItems.json';
import Image from 'next/image';
import Link from 'next/link';

const MobileSideBar = ({ handleOpen }: any) => {
  const handleClick = (link: string) => {
    localStorage.setItem('active', link);
    setTimeout(() => {
      handleOpen(false);
    }, 500);
  };
  const activeLink = localStorage.getItem('active');
  return (
    <OutsideClickHandler onOutsideClick={() => handleOpen(false)}>
      <div className="w-[15rem] shadow-xl absolute pl-3 overflow-hidden pr-8 py-8 mr-0 border-r-2 h-[100vh] right-0 top-0 bg-white bottom-0" style={{ marginRight: '-.6rem' }}>
        <div className='absolute right-5 top-9' onClick={() => handleOpen(false)}>
          <Image src={'/icons/close.svg'} width={18} height={18} alt={'Close'} />
        </div>
        <div className="flex flex-col gap-4 relative">
          {
            menuItems.map((item, key) => {
              return (
                <>
                  <Link key={key} href={item.link} className={'flex max-w-[130px]}'} onClick={() => handleClick(item.link)}>
                    <Image src={activeLink === item.link ? item.outlinedIcon : item.icon} height={20} width={20} alt={item.title} className="mr-4" />
                    <h3 className={`${activeLink === item.link ? 'text-[#0075FF]' : 'text-[#717986]'} hover:text-[#0075FF] mt-1`}>{item.title}</h3>
                  </Link>
                </>
              );
            })
          }
        </div>
      </div>
    </OutsideClickHandler>
  );
};

export default MobileSideBar;
