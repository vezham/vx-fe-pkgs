import { Brand } from '@vezham/react/components/brand'
import type { BrandProps } from '@vezham/react/components/brand'

export const BrandChannels = (props: Pick<BrandProps, 'logoSize'>) => (
  <div className="flex flex-col items-start gap-4">
    <Brand name="Vezham" channel="" {...props} />
    <Brand name="Vezham" channel="intra" {...props} />
    <Brand name="Vezham" channel="oss" {...props} />
    <Brand name="Vezham" channel="Preview" {...props} />
  </div>
)
