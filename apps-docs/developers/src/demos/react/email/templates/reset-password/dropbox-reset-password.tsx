import {
  Body,
  Button,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import tailwindConfig from '../shared/tailwind.config'

interface Props {
  userFirstname?: string
  resetPasswordLink?: string
}

export const Example = ({ userFirstname, resetPasswordLink }: Props) => {
  return (
    <Html>
      <Head />
      <Tailwind config={tailwindConfig}>
        <Body className="bg-[#f6f9fc] py-2.5">
          <Preview>Dropbox reset your password</Preview>
          <Container className="border border-solid border-[#f0f0f0] bg-white p-[45px]">
            <Img
              src={`/email-examples/templates/dropbox-logo.png`}
              width="40"
              height="33"
              alt="Dropbox"
            />
            <Section>
              <Text className="font-dropbox text-base leading-[26px] font-light text-[#404040]">
                Hi {userFirstname},
              </Text>
              <Text className="font-dropbox text-base leading-[26px] font-light text-[#404040]">
                Someone recently requested a password change for your Dropbox
                account. If this was you, you can set a new password here:
              </Text>
              <Button
                className="font-dropbox-sans block w-[210px] rounded bg-[#007ee6] px-[7px] py-[14px] text-center text-[15px] text-white no-underline"
                href={resetPasswordLink}>
                Reset password
              </Button>
              <Text className="font-dropbox text-base leading-[26px] font-light text-[#404040]">
                If you don&apos;t want to change your password or didn&apos;t
                request this, just ignore and delete this message.
              </Text>
              <Text className="font-dropbox text-base leading-[26px] font-light text-[#404040]">
                To keep your account secure, please don&apos;t forward this
                email to anyone. See our Help Center for{' '}
                <Link className="underline" href={resetPasswordLink}>
                  more security tips.
                </Link>
              </Text>
              <Text className="font-dropbox text-base leading-[26px] font-light text-[#404040]">
                Happy Dropboxing!
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

Example.PreviewProps = {
  userFirstname: 'Alan',
  resetPasswordLink: 'https://www.dropbox.com'
} as Props

Example.tailwindConfig = tailwindConfig
