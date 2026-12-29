import type { ImgHTMLAttributes } from 'react';

const ICONS8_IDS = {
  tooth: 'ttRZ8J14OXln',
  calendar: '4sb8MbMbBFch',
  clock: '657YH2VNSu3P',
  phone: 'LiR4CxU95WHN',
  shield: 'oBoTCLqp6f98',
  whatsapp: 'NbFzPWly011B',
  mail: 'KfHilSxIOXzx',
} as const;

export type Icons8Name = keyof typeof ICONS8_IDS;

interface Icons8IconProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> {
  name: Icons8Name;
  size?: number;
  color?: string;
}

export function Icons8Icon({
  name,
  size = 18,
  color = '0a231d',
  className = '',
  alt = '',
  ...rest
}: Icons8IconProps) {
  const id = ICONS8_IDS[name];
  const hex = color.replace(/^#/, '');
  const src = `https://img.icons8.com/?id=${id}&format=png&size=48&color=${hex}`;
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      aria-hidden={alt === '' ? true : undefined}
      loading="eager"
      decoding="async"
      className={`inline-block shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      {...rest}
    />
  );
}
