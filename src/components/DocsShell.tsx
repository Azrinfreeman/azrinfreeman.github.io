import { useEffect, useState, type ReactNode } from 'react';
import {
  Cross2Icon,
  ExternalLinkIcon,
  HamburgerMenuIcon,
  MoonIcon,
  SunIcon,
} from '@radix-ui/react-icons';
import {
  Avatar,
  Box,
  Button,
  Container,
  Dialog,
  Flex,
  Grid,
  IconButton,
  Link,
  ScrollArea,
  Text,
  VisuallyHidden,
} from '@radix-ui/themes';
import { PROFILE } from '../data/profile';
import type { ThemeMode } from '../types';

export interface SidebarNavItem {
  href: string;
  label: string;
  external?: boolean;
  rel?: string;
}

export interface SidebarNavGroup {
  label: string;
  items: SidebarNavItem[];
}

interface DocsShellProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  brandHref?: string;
  sidebarGroups: SidebarNavGroup[];
  headerActions?: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

function SidebarNavContent({
  groups,
  activeSection,
  onNavigate,
}: {
  groups: SidebarNavGroup[];
  activeSection: string | null;
  onNavigate?: () => void;
}) {
  return (
    <Flex direction="column" gap="5">
      {groups.map((group) => (
        <Box key={group.label}>
          <Text as="p" size="1" weight="medium" color="gray" mb="2" ml="2">
            {group.label}
          </Text>
          <Flex direction="column" gap="1">
            {group.items.map((item) => {
              const isInPage = item.href.startsWith('#');
              const isActive = isInPage && activeSection === item.href.slice(1);
              const linkRel = item.external ? (item.rel ?? 'noopener noreferrer') : undefined;

              return (
                <Button
                  key={`${item.href}-${item.label}`}
                  asChild
                  variant={isActive ? 'soft' : 'ghost'}
                  color={isActive ? undefined : 'gray'}
                  size="2"
                  style={{ justifyContent: 'flex-start', width: '100%' }}
                >
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={linkRel}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={onNavigate}
                  >
                    <Flex align="center" justify="between" width="100%" gap="2">
                      <span>{item.label}</span>
                      {item.external ? <ExternalLinkIcon aria-hidden="true" /> : null}
                    </Flex>
                  </a>
                </Button>
              );
            })}
          </Flex>
        </Box>
      ))}
    </Flex>
  );
}

/** Sticky top bar, fixed desktop navigation sidebar, mobile menu dialog, and main docs column. */
export function DocsShell({
  theme,
  onToggleTheme,
  brandHref = '#top',
  sidebarGroups,
  headerActions,
  footer,
  children,
}: DocsShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const inPageElements: HTMLElement[] = [];
    for (const group of sidebarGroups) {
      for (const item of group.items) {
        if (item.href.startsWith('#')) {
          const target = document.getElementById(item.href.slice(1));
          if (target) {
            inPageElements.push(target);
          }
        }
      }
    }

    if (inPageElements.length === 0) {
      return;
    }

    // Track every section's latest state; a callback only reports the sections that changed.
    const intersecting = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          intersecting.set(entry.target, entry.isIntersecting);
        }
        const topVisible = inPageElements
          .filter((section) => intersecting.get(section))
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
        if (topVisible) {
          setActiveSection(topVisible.id);
        }
      },
      { rootMargin: '-15% 0px -55% 0px' },
    );

    for (const section of inPageElements) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, [sidebarGroups]);

  return (
    <Box minHeight="100dvh">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Box
        asChild
        position="sticky"
        top="0"
        style={{
          zIndex: 20,
          height: 56,
          backgroundColor: 'var(--color-background)',
          borderBottom: '1px solid var(--gray-a5)',
        }}
      >
        <header>
          <Flex align="center" justify="between" gap="3" height="100%" px={{ initial: '4', sm: '5' }}>
            <Link href={brandHref} underline="none" highContrast>
              <Flex align="center" gap="2">
                <Avatar size="1" fallback="A" variant="solid" radius="medium" aria-hidden="true" />
                <Text weight="bold" size="3">
                  {PROFILE.name}
                </Text>
              </Flex>
            </Link>

            <Flex align="center" gap="2">
              {headerActions}
              <IconButton
                type="button"
                variant="ghost"
                color="gray"
                size="2"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <SunIcon aria-hidden="true" /> : <MoonIcon aria-hidden="true" />}
              </IconButton>

              <Box display={{ initial: 'block', md: 'none' }}>
                <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
                  <Dialog.Trigger>
                    <IconButton
                      type="button"
                      variant="ghost"
                      color="gray"
                      size="2"
                      aria-label="Open navigation menu"
                    >
                      <HamburgerMenuIcon aria-hidden="true" />
                    </IconButton>
                  </Dialog.Trigger>

                  <Dialog.Content maxWidth="320px">
                    <Flex justify="between" align="center" mb="3">
                      <Dialog.Title size="4" mb="0">
                        Navigation
                      </Dialog.Title>
                      <Dialog.Close>
                        <IconButton
                          type="button"
                          variant="ghost"
                          color="gray"
                          size="2"
                          aria-label="Close navigation menu"
                        >
                          <Cross2Icon aria-hidden="true" />
                        </IconButton>
                      </Dialog.Close>
                    </Flex>
                    <VisuallyHidden>
                      <Dialog.Description>Page sections and external links</Dialog.Description>
                    </VisuallyHidden>
                    <SidebarNavContent
                      groups={sidebarGroups}
                      activeSection={activeSection}
                      onNavigate={() => setMenuOpen(false)}
                    />
                  </Dialog.Content>
                </Dialog.Root>
              </Box>
            </Flex>
          </Flex>
        </header>
      </Box>

      <Grid
        columns={{ initial: '1', md: '240px minmax(0, 1fr)' }}
        style={{ minHeight: 'calc(100dvh - 56px)' }}
      >
        <Box
          asChild
          display={{ initial: 'none', md: 'block' }}
          style={{
            borderRight: '1px solid var(--gray-a5)',
            backgroundColor: 'var(--color-background)',
            position: 'sticky',
            top: 56,
            height: 'calc(100dvh - 56px)',
          }}
        >
          <aside aria-label="Page navigation">
            <ScrollArea type="auto" scrollbars="vertical" style={{ height: '100%' }}>
              <Box p="4">
                <SidebarNavContent groups={sidebarGroups} activeSection={activeSection} />
              </Box>
            </ScrollArea>
          </aside>
        </Box>

        <Box minWidth="0">
          <main id="main-content" tabIndex={-1}>
            <Container size="4" px={{ initial: '4', sm: '6', lg: '8' }}>
              {children}
            </Container>
          </main>
          {footer}
        </Box>
      </Grid>
    </Box>
  );
}
