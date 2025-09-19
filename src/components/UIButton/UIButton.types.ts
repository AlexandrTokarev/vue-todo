import type { ButtonHTMLAttributes } from 'vue';
import type { RouterLinkProps } from 'vue-router';

export type ButtonVariant = 'filled';
export type ButtonColor = 'blue' | 'red';

export interface BaseButtonProps {
  variant?: ButtonVariant;
  color?: ButtonColor;
}

export type ButtonAsButton = BaseButtonProps & /* @vue-ignore */ ButtonHTMLAttributes & { as?: 'button' };
export type ButtonAsLink = BaseButtonProps & /* @vue-ignore */ RouterLinkProps & { as?: 'link' };

export type ButtonProps = ButtonAsButton | ButtonAsLink;
