import { Brand } from '@vezham/react/components/brand'
import type { BrandProps } from '@vezham/react/components/brand'

export const Link = (props: Pick<BrandProps, 'name' | 'channel' | 'logoSize'>) => (
  <Brand.Link to="/" name="Vezham" channel="" logoSize={22} {...props} />
)
