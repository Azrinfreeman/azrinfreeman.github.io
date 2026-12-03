import { useState } from 'react';
import { CheckIcon, CopyIcon, EnvelopeClosedIcon } from '@radix-ui/react-icons';
import {
  Box,
  Button,
  Container,
  DataList,
  Flex,
  Grid,
  Heading,
  Link,
  Section,
  Separator,
  Text,
} from '@radix-ui/themes';
import { PROFILE } from '../data/profile';

interface ContactFooterProps {
  variant: 'portfolio' | 'hire';
}

export function ContactFooter({ variant }: ContactFooterProps) {
  const [copyStatus, setCopyStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setCopyStatus('Email address copied.');
    } catch {
      setCopied(false);
      setCopyStatus('Could not copy the address. Use the email link.');
    }
    window.setTimeout(() => {
      setCopied(false);
      setCopyStatus('');
    }, 3000);
  };

  const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    "Hi Azrin, I'm reaching out from your portfolio site.",
  )}`;

  const heading = variant === 'portfolio' ? 'Contact' : "Tell me what you're building";
  const intro =
    variant === 'portfolio'
      ? "Whether you're reviewing my work for a role, a collaboration, or a contract, email is the fastest way to reach me. I reply within a day."
      : 'Email or message me about a project, research prototype or developer role.';
  const availability =
    variant === 'portfolio'
      ? 'Available immediately for remote or hybrid work.'
      : 'Available for remote work worldwide.';

  return (
    <Box
      asChild
      id="contact"
      style={{
        borderTop: '1px solid var(--gray-a5)',
        backgroundColor: 'var(--gray-2)',
      }}
    >
      <footer>
        <Container size="4" px={{ initial: '4', sm: '6', lg: '8' }}>
          <Section size={{ initial: '2', sm: '3' }}>
            <Grid columns={{ initial: '1', sm: '2' }} gap="6" align="start">
              <Box>
                <Heading as="h2" size="6" mb="2">
                  {heading}
                </Heading>
                <Text as="p" size="3" color="gray" mb="4" style={{ maxWidth: '42ch' }}>
                  {intro}
                </Text>
                <DataList.Root size="1">
                  <DataList.Item>
                    <DataList.Label>Location</DataList.Label>
                    <DataList.Value>
                      {PROFILE.location} ({PROFILE.timezone})
                    </DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label>Availability</DataList.Label>
                    <DataList.Value>{availability}</DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label>Relocation</DataList.Label>
                    <DataList.Value>{PROFILE.relocationNote}</DataList.Value>
                  </DataList.Item>
                </DataList.Root>
              </Box>

              <Flex direction="column" gap="3" align="start">
                {variant === 'portfolio' ? (
                  <>
                    <Button asChild size="3">
                      <a href={`mailto:${PROFILE.email}`}>
                        <EnvelopeClosedIcon aria-hidden="true" />
                        Email me
                      </a>
                    </Button>
                    <Flex wrap="wrap" align="center" gap="3">
                      <Button
                        type="button"
                        variant="surface"
                        color="gray"
                        size="2"
                        onClick={handleCopyEmail}
                      >
                        {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
                        {copied ? 'Copied' : 'Copy email'}
                      </Button>
                      <Link href={whatsappHref} target="_blank" rel="noopener noreferrer" size="2">
                        WhatsApp {PROFILE.phoneDisplay}
                      </Link>
                    </Flex>
                  </>
                ) : (
                  <>
                    <Button asChild size="3">
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                        WhatsApp {PROFILE.phoneDisplay}
                      </a>
                    </Button>
                    <Flex wrap="wrap" align="center" gap="3">
                      <Link
                        href={`mailto:${PROFILE.email}`}
                        size="2"
                        style={{ overflowWrap: 'anywhere' }}
                      >
                        {PROFILE.email}
                      </Link>
                      <Button
                        type="button"
                        variant="surface"
                        color="gray"
                        size="2"
                        onClick={handleCopyEmail}
                      >
                        {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
                        {copied ? 'Copied' : 'Copy email'}
                      </Button>
                    </Flex>
                  </>
                )}

                <Box role="status" aria-live="polite">
                  {copyStatus ? (
                    <Text size="2" color="gray">
                      {copyStatus}
                    </Text>
                  ) : null}
                </Box>

                <Flex wrap="wrap" gap="4">
                  <Link href={PROFILE.linkedinUrl} target="_blank" rel="me noopener noreferrer" size="2">
                    LinkedIn
                  </Link>
                  <Link href={PROFILE.githubUrl} target="_blank" rel="me noopener noreferrer" size="2">
                    GitHub
                  </Link>
                  <Link href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" size="2">
                    Resume (PDF)
                  </Link>
                </Flex>
              </Flex>
            </Grid>

            <Separator size="4" my="5" />

            <Flex wrap="wrap" align="center" justify="between" gap="3">
              <Text size="2" color="gray">
                © 2026 {PROFILE.name}
              </Text>
              {variant === 'portfolio' ? (
                <Text size="2" color="gray">
                  Looking for freelance or contract development?{' '}
                  <Link href="/hire/">View services and rates</Link>.
                </Text>
              ) : (
                <Text size="2" color="gray">
                  Want to see the work itself? <Link href="/#projects">Back to portfolio</Link>.
                </Text>
              )}
            </Flex>
          </Section>
        </Container>
      </footer>
    </Box>
  );
}
