import { useEffect, useState } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { SERVER_URL } from 'config';

const dateCalculator = (currentData: string) => {
  const today = new Date();
  const date1: any = new Date(currentData);
  const date2: any = new Date(
    `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`
  );
  const diffTime = Math.abs(date2 - date1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays > 365) {
    return `${Math.trunc(diffDays / 365)} year ago`;
  } else if (diffDays > 31) {
    return `${Math.trunc(diffDays / 30)} Months ago`;
  } else {
    return `${diffDays} days ago`;
  }
};
const temp: string | null = localStorage.getItem('zoom');
const local = () => temp && JSON.parse(temp);
const handleZoomAPi = async (
  userZoomDetail: any,
  setMeetings: any,
  setUser: any
) => {
  const details: any = {
    id: userZoomDetail?.id || local()?.id,
    token: userZoomDetail?.token || local()?.token,
  };
  if (details?.id && details?.token) {
    const url = `${SERVER_URL}/integrations/zoom/activities?id=${details?.id}&field=meetinglist`;
    const config = {
      headers: {
        Authorization: `Bearer ${details?.token}`,
      },
    };
    const response = await axios
      .get(url, config)
      .catch((error) => console.log(error));
    if (response?.data?.data) {
      setMeetings(response?.data?.data?.meetings);
    }

    const userUrl = `${SERVER_URL}/integrations/zoom/activities?field=userDetails`;
    const userResponse = await axios
      .get(userUrl, config)
      .catch((error) => console.log(error));
    if (userResponse?.data?.data) {
      setUser(userResponse?.data?.data);
    }
  }
};

const api = async (meetingID: string) => {
  const userUrl = `${SERVER_URL}/integrations/zoom/activities?field=meetingDetails&id=${meetingID}`;
  const details: any = {
    id: local()?.id,
    token: local()?.token,
  };
  const config = {
    headers: {
      Authorization: `Bearer ${details?.token}`,
    },
  };
  if (details?.id && details?.token) {
    const participantName = await axios
      .get(userUrl, config)
      .catch((error) => console.log(error));
    return participantName?.data;
  }
};

const participants = (meetingID: string) => {
  const data: any = api(meetingID);
  if (data?.participants) {
    return data.participants[0].name;
  } else {
    return '';
  }
};

export const ZoomEventList = () => {
  const [meetings, setMeetings] = useState([]);
  const [user, setUser] = useState({ display_name: '' });
  const code = window?.location?.search?.split('=');
  const userZoomDetail = {
    id: code[1]?.split('&')[0],
    token: code[2],
  };
  useEffect(() => {
    if (userZoomDetail.id && userZoomDetail.token) {
      localStorage.setItem('zoom', JSON.stringify(userZoomDetail));
    }
  }, []);

  useEffect(() => {
    handleZoomAPi(userZoomDetail, setMeetings, setUser);
  }, []);

  return (
    <>
      {meetings?.length > 0 &&
        meetings?.map((data: any) => (
          <div className="flex flex-row gap-4 border-b-2 pb-4 mb-10">
            <div className="h-200 flex items-center">
              <Image width={30} height={30} src="/icons/user.png" alt="user" />
            </div>
            <div>
              <h1 className="font-bold text-sm">{user?.display_name}</h1>

              <div className="flex gap-2 items-baseline">
                <Image
                  width={10}
                  height={10}
                  src="/icons/zoomlogo.png"
                  alt="user"
                  className="object-contain"
                />
                <p className="text-[#717986] text-xs">
                  Recent had zoom meeting {participants(data?.id)}
                </p>
                
                <p className="text-[#717986] text-xs">
                  {dateCalculator(data?.start_time?.split('T')[0])}
                </p>
              </div>
            </div>
          </div>
        ))}
    </>
  );
};
