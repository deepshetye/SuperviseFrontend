import { Loader } from '@components/Loader';
import Image from 'next/image';

export default function Card({
  title,
  description,
  icon,
  onClick,
  width = 30,
  height = 30,
  done,
  loading,
}: {
  title: string;
  description: string;
  icon: string;
  onClick: () => void;
  width?: number;
  height?: number;
  done?: boolean;
  loading?: boolean;
}) {
  return (
    <div className="flex">
      <div className="h-200 flex items-center mr-6">
        <Image src={icon} width={width} height={height} alt="logo" />
      </div>

      <div className="flex-1">
        <h1 className="font-bold text-lg mb-3">{title}</h1>
        <p className="text-[#717986] break-keep" style={{ maxWidth: '405px' }}>{description}</p>

        <button
          onClick={() => {
            if (!done) {
              onClick();
            }
          }}
          className={`${!done
            ? 'bg-[#0075FF] text-white'
            : 'bg-white text-[#002D56] border border-[#415669] cursor-default'
          }  text-sm font-bold px-4 py-2 rounded-full mt-4 w-[200px] flex items-center justify-center gap-2 border-black/10 border hover:drop-shadow-md drop-shadow-xl`}
        >
          {loading ? (
            <Loader />
          ) : (
            <>
              {done && (
                <Image
                  src={'/icons/done.png'}
                  width={20}
                  height={20}
                  alt="done"
                />
              )}
              {done ? 'Conected' : 'Connect'}
            </>
          )}
        </button>
      </div>
    </div>
  );
}