import { Brand } from '@vezham/react/components/brand'
import type { BrandProps } from '@vezham/react/components/brand'

export const LogoSizes = (props: Pick<BrandProps, 'channel'>) => (
  <div className="flex flex-col items-start gap-4">
    <Brand name="Vezham" channel="" logoSize={16} {...props} />
    <Brand name="Vezham" channel="" logoSize={20} {...props} />
    <Brand name="Vezham" channel="" logoSize={28} {...props} />
  </div>
)
