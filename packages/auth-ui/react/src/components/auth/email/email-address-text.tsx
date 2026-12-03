import { Link } from '@vezham/react-email'

export const EmailAddressText = ({
  appName,
  email,
  placeholder = '{email}',
  text
}: {
  appName?: string
  email?: string
  placeholder?: '{email}' | '{emailAddress}'
  text: string
}) => {
  const message = text
    .replace('{appName}', appName || '')
    .replaceAll(/\s{2}/g, ' ')
    .replace(' .', '.')
  if (!email)
    return message
      .replace(placeholder, '')
      .replaceAll(/\s{2}/g, ' ')
      .replace(' .', '.')

  const [beforeEmail, afterEmail] = message.split(placeholder)
  return (
    <>
      {beforeEmail}
      <Link href={`mailto:${email}`} className="text-primary font-medium">
        {email}
      </Link>
      {afterEmail}
    </>
  )
}
