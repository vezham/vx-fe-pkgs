import { Button } from '@vezham/email-react'

export const Example = () => {
  return (
    <Button
      href="https://vezham.com"
      style={{
        width: '100%',
        boxSizing: 'border-box',
        padding: 12,
        fontWeight: 600,
        borderRadius: 8,
        textAlign: 'center',
        backgroundColor: 'rgb(79,70,229)',
        color: 'rgb(255,255,255)'
      }}>
      Get started
    </Button>
  )
}
