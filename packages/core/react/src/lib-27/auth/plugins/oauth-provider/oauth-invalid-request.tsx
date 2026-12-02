import { Card, type CardProps, cn } from '@vezham/react-v3'

export const OAuthInvalidRequest = ({
  className,
  labels,
  variant
}: {
  className?: string
  labels: { invalidRequest: string; invalidRequestDescription: string }
  variant?: CardProps['variant']
}) => (
  <Card
    className={cn('w-full max-w-md gap-5 md:p-6', className)}
    variant={variant}>
    <Card.Header>
      <Card.Title className="text-xl font-semibold">
        {labels.invalidRequest}
      </Card.Title>
      <Card.Description>{labels.invalidRequestDescription}</Card.Description>
    </Card.Header>
  </Card>
)
