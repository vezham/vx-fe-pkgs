import { Email } from '@vezham/email-react'

interface Props {
  name?: string
  workspaceUrl?: string
}

export const Example = ({
  name = 'Ada',
  workspaceUrl = 'https://example.com/workspace'
}: Props) => (
  <Email.Html>
    <Email.Head />
    <Email.Body>
      <Email.Preview>Your workspace is ready</Email.Preview>
      <Email.Container>
        <Email.Heading>Welcome, {name}!</Email.Heading>
        <Email.Text>Your workspace is ready.</Email.Text>
        <Email.Button href={workspaceUrl}>Open workspace</Email.Button>
      </Email.Container>
    </Email.Body>
  </Email.Html>
)

Example.PreviewProps = {
  name: 'Ada',
  workspaceUrl: 'https://example.com/workspace'
}
