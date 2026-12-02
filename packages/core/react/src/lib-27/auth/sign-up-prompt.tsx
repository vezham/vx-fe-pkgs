import { Description, Link } from '@vezham/react-v3'

export const SignUpPrompt = ({
  href,
  labels
}: {
  href: string
  labels: { needToCreateAnAccount: string; signUp: string }
}) => (
  <Description className="text-sm">
    {labels.needToCreateAnAccount}{' '}
    <Link
      href={href}
      className="text-accent decoration-accent-hover no-underline hover:underline">
      {labels.signUp}
    </Link>
  </Description>
)
