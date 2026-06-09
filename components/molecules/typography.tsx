import React from "react";

type TypographyBaseProps = {
  color?: string;
  children: React.ReactNode;
}

type HeadingTypographyProps = TypographyBaseProps & {
  as: 'h';
  level?: 1 | 2 | 3 | 4 | 5;
  size?: never;
}

type ParagraphTypographyProps = TypographyBaseProps & {
  as: 'p' | 'span';
  level?: never;
  size?: string;
}

export type TypographyProps = HeadingTypographyProps | ParagraphTypographyProps;

export const Typography = ({
  as,
  level = 1,
  color = "text-white",
  children,
  size = "text-medium"
}: TypographyProps) => {
  const headingConfigs = {
    1: '',
    2: 'text-xlarge font-medium',
    3: 'text-large font-medium',
    4: '',
    5: ''
  }

  const tag = as === 'p' || as === 'span' ? as : `h${level}`
  const className = as === 'p' || as === 'span'
    ? `${size} ${color}`
    : `${headingConfigs[level!]} ${color}`

  return React.createElement(tag, { className }, children);
}