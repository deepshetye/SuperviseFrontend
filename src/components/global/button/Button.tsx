'use client';
import React from 'react';

import { ButtonStyle } from './Button.style';

interface ButtonType {
  isOutlined?: boolean;
  isRounded?: boolean;
  disabled?: boolean;
  label: string;
  style?: string;
  children?: JSX.Element;
  onClick?: any;
  type?: any;
}

const Button = ({
  label,
  style,
  children,
  isOutlined,
  isRounded = true,
  ...rest
}: ButtonType) => {
  const buttonStyle = isRounded
    ? ButtonStyle[isOutlined ? 'rounded_outlined' : 'rounded_fill']
    : ButtonStyle.square_fill;

  return (
    <button className={`${buttonStyle} ${style}`} {...rest}>
      {children ? children : label}
    </button>
  );
};

export default Button;
