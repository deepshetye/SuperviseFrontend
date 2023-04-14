import React, { useMemo } from 'react';
import { MemberRevisionsType } from 'app/(protected)/teams/[team_member_id]/activity/page';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const GradientColors = () => {
  return (
    <linearGradient id="colorView" x1="0" y1="0" x2="0" y2="1">
      <stop offset="30%" stopColor="#0075FF" stopOpacity={0.4} />
      <stop offset="75%" stopColor="#FFFFFF" stopOpacity={0.2} />
      <stop offset="95%" stopColor="#FFFFFF" stopOpacity={0.1} />
    </linearGradient>
  );
};

type MemberActivityGraphProps = {
  selectedDate: string;
  data: MemberRevisionsType[];
};

const MemberActivityGraph: React.FC<MemberActivityGraphProps> = ({
  selectedDate,
  data,
}) => {
  const filteredData = useMemo(
    () =>
      data
        .filter((item) => {
          const itemDateObj = new Date(item.files.file_updated_at);
          const selectedDateObj = new Date(selectedDate);
          return itemDateObj.toDateString() === selectedDateObj.toDateString();
        })
        .map((item) => item.files.file_updated_at),
    [data, selectedDate],
  );
  const chartData = useMemo(() => {
    const tempData: any[] = [];
    filteredData.forEach((time) => {
      const timeObj = new Date(time);
      const hour = timeObj.getHours();
      const minutes = timeObj.getMinutes();
      const timeString = `${hour}:${minutes}`;
      const existingData = tempData.find((item) => item.name === timeString);
      if (existingData) {
        existingData.view += 1;
      } else {
        tempData.push({ view: 1, name: timeString });
      }
    });
    return tempData;
  }, [filteredData]);

  return (
    <div className="text-[#fff] ease-in-out px-4 h-full duration-300">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <GradientColors />
          </defs>
          <Tooltip
            itemStyle={{ color: '#fff', backgroundColor: '#0A1322' }}
            contentStyle={{ backgroundColor: '#0A1322' }}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: '#B6BAC3' }}
            stroke="#EEEEEE"
            interval="preserveStartEnd"
          />
          <Area
            dataKey="view"
            type="monotone"
            stroke="#0075FF"
            strokeWidth={3}
            strokeOpacity={1}
            fill="url(#colorView)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MemberActivityGraph;
