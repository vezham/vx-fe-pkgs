import * as React from 'react';
import { emailTheme } from '../../../theme.js';
import { markAsElement } from '../element-marker.js';

export type LinkProps = Readonly<React.ComponentPropsWithoutRef<'a'>>;

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ target = '_blank', style, ...props }, ref) => (
    <a
      {...props}
      ref={ref}
      style={{
        color: emailTheme.styles.link.color,
        textDecorationLine: 'none',
        ...style,
      }}
      target={target}
    >
      {props.children}
    </a>
  ),
);

Link.displayName = 'Link';
markAsElement(Link);
