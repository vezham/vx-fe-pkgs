import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text
} from '@vezham/email-react'

import tailwindConfig from '../shared/tailwind.config'

export const Example = () => (
  <Html>
    <Head />
    <Tailwind config={tailwindConfig}>
      <Body className="font-codepen m-0 bg-[#505050]">
        <Preview>#CodePenChallenge: Cubes</Preview>
        <Section className="m-0 mx-auto w-full bg-[#191919] pb-[30px]">
          <Img
            className="mx-auto max-w-full"
            src={`/email-examples/templates/codepen-challengers.png`}
            width={600}
            alt="codepen"
          />
        </Section>
        <Container className="mx-auto w-[648px] max-w-full">
          <Text className="m-0 mb-4 bg-[#505050] py-[10px] text-center text-[13px]">
            <Link className="text-white">View this Challenge on CodePen</Link>
          </Text>

          <Heading className="mb-0 bg-[#f0d361] p-[30px] font-normal text-[#191919]">
            <strong>This week:</strong> #CodePenChallenge:{' '}
            <Text className="mt-1 mb-0 text-[32px]">Cubes</Text>
          </Heading>

          <Section className="m-0 bg-white px-6 py-0">
            <Text className="text-base">The Shape challenge continues!</Text>

            <Text className="text-base">
              Last week, we kicked things off with round shapes. We "rounded" up
              the Pens from week one in our{' '}
              <Link className="text-[#15c]">#CodePenChallenge: Round</Link>{' '}
              collection.
            </Text>

            <Text className="text-base">This week, we move on to cubes 🧊</Text>

            <Text className="text-base">
              Creating cubes in the browser is all about mastery of illusion.
              Take control of perspective and shadows and you can make the magic
              of 3D on a flat screen 🧙
            </Text>

            <Text className="text-base">
              This week is a fun chance to work on your CSS shape-building
              skills, or dig into a 3D JavaScript library like Three.js.
            </Text>

            <Text className="text-base">
              This week's starter template features an ice cube emoji to help
              inspire a "cool" idea for your Pen. As always, the template is
              just a jumping off point. Feel free to incorporate the 🧊 in your
              creation, add more elements, or freeze it out completely and start
              over from scratch!
            </Text>

            <Text className="m-0 mb-10 border-[6px] border-solid border-[#ebd473] p-5 text-base">
              💪 <strong>Your Challenge:</strong>{' '}
              <Link className="text-[#15c]">
                create a Pen that includes cube shapes.
              </Link>
            </Text>

            <Img
              className="max-w-full"
              src={`/email-examples/templates/codepen-cube.png`}
              width={600}
              alt="codepen"
            />

            <Section className="mt-10 mb-6 border-[6px] border-solid border-[#2138c6] bg-[#0b112a] px-5 pt-[35px] pb-[30px] text-center text-white">
              <Img
                className="mx-auto mb-[30px]"
                src={`/email-examples/templates/codepen-pro.png`}
                width={250}
                alt="codepen"
              />

              <Text>
                CodePen PRO combines a bunch of features that can help any
                front-end designer or developer at any experience level.
              </Text>

              <Button className="rounded border-0 bg-[#2138c6] p-3 text-[15px] leading-[18px] text-white">
                <strong>Learn More</strong>
              </Button>
            </Section>
          </Section>

          <Text className="bg-[#f5d247] p-[30px] text-lg leading-[1.5]">
            <strong>To participate:</strong>{' '}
            <Link className="text-[#15c]">Create a Pen →</Link> and tag it{' '}
            <Link className="text-[#15c]">
              <strong>codepenchallenge</strong>
            </Link>{' '}
            and
            <Link className="text-[#15c]">
              {' '}
              <strong>cpc-cubes</strong>
            </Link>
            . We'll be watching and gathering the Pens into a Collection, and
            sharing on <Link className="text-[#15c]">Twitter</Link> and{' '}
            <Link className="text-[#15c]">Instagram</Link> (Use the
            #CodePenChallenge tag on Twitter and Instagram as well).
          </Text>

          <Section className="m-0 bg-white px-6">
            <Row>
              <Column className="w-1/2 pr-[10px] align-top">
                <Text className="text-lg leading-[1.1] font-black">IDEAS!</Text>

                <Section className="m-0 mb-5 rounded-[10px] border border-solid border-[#f4d247] bg-[#fff4c8] p-5 text-center text-[36px]">
                  🌟
                  <Text className="text-left text-[13px]">
                    This week we move from 2 dimensions to three! Maybe you
                    could exercise your{' '}
                    <Link className="text-[#15c]">perspective</Link> in CSS to
                    create a 3D cube. Or, you can try out creating 3D shapes in
                    JavaScript, using <Link className="text-[#15c]">WebGL</Link>{' '}
                    or building a{' '}
                    <Link className="text-[#15c]">Three.js scene</Link>.
                  </Text>
                </Section>

                <Section className="m-0 mb-5 rounded-[10px] border border-solid border-[#f4d247] bg-[#fff4c8] p-5 text-center text-[36px]">
                  🌟
                  <Text className="text-left text-[13px]">
                    There's more to cubes than just six square sides. There are
                    variations on the cube that could be fun to play with this
                    week: <Link className="text-[#15c]">cuboid shapes</Link> are
                    hexahedrons with faces that aren't always squares. And if
                    you want to really push the boundaries of shape, consider
                    the 4 dimensional{' '}
                    <Link className="text-[#15c]">tesseract!</Link>
                  </Text>
                </Section>

                <Section className="m-0 mb-5 rounded-[10px] border border-solid border-[#f4d247] bg-[#fff4c8] p-5 text-center text-[36px]">
                  🌟
                  <Text className="text-left text-[13px]">
                    Here's a mind-bending idea that can combine the round shapes
                    from week one with this week's cube theme:{' '}
                    <Link className="text-[#15c]">Spherical Cubes</Link> 😳
                    Solving longstanding mathematical mysteries is probably
                    outside the scope of a CodePen challenge, but you could use
                    front-end tools to explore fitting spheres into cubes, or
                    vice-versa.
                  </Text>
                </Section>
              </Column>
              <Column className="w-1/2 pl-[10px] align-top">
                <Text className="text-lg leading-[1.1] font-black">
                  RESOURCES!
                </Text>

                <Section className="m-0 mb-5 rounded-[10px] border border-solid border-[#92bfd0] bg-[#d9f6ff] p-5 text-center text-[36px]">
                  📖
                  <Text className="text-left text-[13px]">
                    Learn all about{' '}
                    <Link className="text-[#15c]">
                      How CSS Perspective Works
                    </Link>{' '}
                    and how to build a 3D CSS cube from scratch in Amit Sheen's
                    in-depth tutorial for CSS-Tricks. Or, check out stunning
                    examples of WebGL cubes from Matthias Hurrle:{' '}
                    <Link className="text-[#15c]">Just Ice</Link> and{' '}
                    <Link className="text-[#15c]">Posing</Link>.
                  </Text>
                </Section>

                <Section className="m-0 mb-5 rounded-[10px] border border-solid border-[#92bfd0] bg-[#d9f6ff] p-5 text-center text-[36px]">
                  📖
                  <Text className="text-left text-[13px]">
                    Want to go beyond the square cube? Draw inspiration from
                    EntropyReversed's{' '}
                    <Link className="text-[#15c]">Pulsating Tesseract</Link>,
                    Josetxu's{' '}
                    <Link className="text-[#15c]">Rainbow Cuboid Loader</Link>,
                    or Ana Tudor's{' '}
                    <Link className="text-[#15c]">
                      Pure CSS cuboid jellyfish
                    </Link>
                    .
                  </Text>
                </Section>

                <Section className="m-0 mb-5 rounded-[10px] border border-solid border-[#92bfd0] bg-[#d9f6ff] p-5 text-center text-[36px]">
                  📖
                  <Text className="text-left text-[13px]">
                    Did that spherical cubes concept pique your interest?
                    Explore Ryan Mulligan's{' '}
                    <Link className="text-[#15c]">Cube Sphere</Link>, Munir
                    Safi's{' '}
                    <Link className="text-[#15c]">
                      3D Sphere to Cube Animation With Virtual Trackball
                    </Link>{' '}
                    and Ana Tudor's{' '}
                    <Link className="text-[#15c]">Infinitely unpack prism</Link>{' '}
                    for more mindbending cube concepts that test the boundaries
                    of how shapes interact with each other.
                  </Text>
                </Section>
              </Column>
            </Row>
          </Section>

          <Section className="mt-[40px] mb-[120px] text-center">
            <Button className="rounded bg-[#222] px-[30px] py-[15px] text-[26px] font-bold text-[#15c]">
              Go to Challenge Page
            </Button>
          </Section>

          <Section className="mb-12 bg-white px-6 text-[#505050]">
            <Text className="text-[13px]">
              You can adjust your{' '}
              <Link className="text-[#505050] underline">
                email preferences
              </Link>{' '}
              any time, or{' '}
              <Link className="text-[#505050] underline">
                instantly opt out
              </Link>{' '}
              of emails of this kind. Need help with anything? Hit up{' '}
              <Link className="text-[#505050] underline">support</Link>.
            </Text>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
)
