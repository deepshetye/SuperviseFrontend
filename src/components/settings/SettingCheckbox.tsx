import React from 'react';

import { SettingCheckboxStyle } from './SettingCheckbox.style';

interface SettingCheckboxTypes {
  id: string;
  value?: string;
  label: string;
  checked: boolean;
}

const SettingCheckbox = ({
  id,
  value,
  label,
  checked,
}: SettingCheckboxTypes) => {
  return (
    <div className={SettingCheckboxStyle.container}>
      <input
        id={id}
        value={value}
        type="checkbox"
        checked={checked}
        className={SettingCheckboxStyle.checkbox}
      />
      <label htmlFor={id} className={SettingCheckboxStyle.label}>
        {label}
      </label>
    </div>
  );
};

export default SettingCheckbox;
