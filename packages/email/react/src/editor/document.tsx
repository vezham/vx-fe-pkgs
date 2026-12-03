import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text
} from '../vendor/react-email/components/index.js'

export type EmailBlock =
  | { id: string; type: 'heading' | 'text'; text: string }
  | { id: string; type: 'button'; text: string; href: string }
  | { id: string; type: 'image'; src: string; alt: string }
  | { id: string; type: 'divider' }

export interface EmailDocument {
  title: string
  preview: string
  blocks: EmailBlock[]
}

const Block = ({ block }: { block: EmailBlock }) => {
  switch (block.type) {
    case 'heading':
      return <Heading>{block.text}</Heading>
    case 'text':
      return <Text style={{ whiteSpace: 'pre-line' }}>{block.text}</Text>
    case 'button':
      return (
        <Button
          href={block.href}
          style={{
            backgroundColor: '#006fee',
            color: '#fff',
            padding: '10px 18px',
            borderRadius: 8
          }}>
          {block.text}
        </Button>
      )
    case 'image':
      return (
        <Img src={block.src} alt={block.alt} style={{ maxWidth: '100%' }} />
      )
    case 'divider':
      return <Hr />
  }
}

export const EmailTemplate = ({ document }: { document: EmailDocument }) => {
  return (
    <Html>
      <Head>
        <title>{document.title}</title>
      </Head>
      <Preview useTitleTag={false}>{document.preview}</Preview>
      <Body
        style={{
          fontFamily: 'Arial, sans-serif',
          color: '#18181b',
          backgroundColor: '#fff'
        }}>
        <Container style={{ maxWidth: 600, margin: '0 auto' }}>
          {document.blocks.map(block => (
            <Section key={block.id}>
              <Block block={block} />
            </Section>
          ))}
        </Container>
      </Body>
    </Html>
  )
}
