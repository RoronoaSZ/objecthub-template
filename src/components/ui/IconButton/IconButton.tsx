import type { ComponentPropsWithoutRef } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '../Button/Button';

type IconButtonProps = Omit<
  ComponentPropsWithoutRef<typeof Button>,
  'children' | 'shape' | 'aria-label' | 'aria-labelledby'
> & {
  icon: LucideIcon;
  'aria-label': string;
};

export function IconButton({ icon: Icon, ...props }: IconButtonProps) {
  return (
    <Button {...props} shape="circle">
      <Icon size={20} aria-hidden="true" />
    </Button>
  );
}
