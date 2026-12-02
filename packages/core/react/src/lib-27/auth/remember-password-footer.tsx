import { Card, Description, Link } from '@vezham/react-v3'

export const RememberPasswordFooter = ({
  href,
  rememberPassword,
  signIn
}: {
  href: string
  rememberPassword: string
  signIn: string
}) => (
  <Card.Footer className="flex-col gap-3">
    <Description className="text-sm">
      {rememberPassword}{' '}
      <Link
        href={href}
        className="text-accent decoration-accent-hover no-underline hover:underline">
        {signIn}
      </Link>
    </Description>
  </Card.Footer>
)
