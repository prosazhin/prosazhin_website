// href — куда ведёт клик по карточке (по умолчанию первая из resourceLinks).
// children — проекты, которые на /projects выводятся внутри карточки родителя.
export const pbstylesCatalog = {
  ru: 'https://prosazhin.github.io/pbstyles/',
  en: 'https://prosazhin.github.io/pbstyles/en/',
};

const projects = (locale) => ({
  tokenbook: {
    order: 0,
    size: 6,
    accent: true,
    first: true,
    href: '/tokenbook',
    tags: ['Design', 'Development'],
    resourceLinks: [
      { url: '/docs/tokenbook', title: 'docs' },
      { url: pbstylesCatalog[locale], title: locale === 'en' ? 'Live demo' : 'Демо' },
      { url: 'https://github.com/prosazhin/tokenbook', title: 'GitHub' },
      { url: 'https://www.npmjs.com/package/tokenbook', title: 'npm' },
    ],
  },
  'design-system': {
    order: 1,
    size: 6,
    accent: true,
    first: true,
    href: '/design-system',
    children: ['pbstyles', 'pbcomponents'],
    tags: ['Design', 'Development'],
    resourceLinks: [],
  },
  pbcomponents: {
    order: 2,
    size: 3,
    accent: true,
    first: false,
    tags: ['Design', 'Development'],
    resourceLinks: [
      { url: '/docs/pbcomponents', title: 'docs' },
      {
        url: 'https://github.com/prosazhin/pbcomponents',
        title: 'GitHub',
      },
      { url: 'https://www.npmjs.com/package/@prosazhin/pbcomponents', title: 'npm' },
      {
        url: 'https://www.figma.com/community/file/1214486013859546496',
        title: 'Figma Community',
      },
      { url: 'https://www.behance.net/gallery/206064847/pbcomponents', title: 'Behance' },
    ],
  },
  pbstyles: {
    order: 3,
    size: 4,
    accent: true,
    first: false,
    tags: ['Design', 'Development'],
    resourceLinks: [
      { url: '/docs/pbstyles', title: 'docs' },
      { url: pbstylesCatalog[locale], title: 'Tokenbook' },
      { url: 'https://github.com/prosazhin/pbstyles', title: 'GitHub' },
      { url: 'https://www.npmjs.com/package/@prosazhin/pbstyles', title: 'npm' },
      {
        url: 'https://www.figma.com/community/file/1213609862805339771',
        title: 'Figma Community',
      },
      { url: 'https://www.behance.net/gallery/162935391/pbstyles', title: 'Behance' },
    ],
  },
  prosazhin_website: {
    order: 6,
    size: 2,
    accent: false,
    first: false,
    tags: ['Design', 'Development'],
    resourceLinks: [
      { url: 'https://prosazhin.dev/', title: 'prosazhin.dev' },
      { url: 'https://github.com/prosazhin/prosazhin_website', title: 'GitHub' },
      {
        url: 'https://www.figma.com/design/O9AtkMq4FD0Hh4JmUJ9swbsq/prosazhin-website?node-id=0-1&t=KTNfs2JHlnNl3Nn6-1',
        title: 'Figma',
      },
    ],
  },
  'mixin-dictionary': {
    order: 5,
    size: 2,
    accent: false,
    first: false,
    tags: ['Development'],
    resourceLinks: [
      { url: '/docs/mixin-dictionary', title: 'docs' },
      { url: 'https://github.com/prosazhin/mixin-dictionary', title: 'GitHub' },
      { url: 'https://www.npmjs.com/package/mixin-dictionary', title: 'npm' },
    ],
  },
  'tailwind-dictionary': {
    order: 4,
    size: 4,
    accent: true,
    first: false,
    href: '/tailwind-dictionary',
    tags: ['Development'],
    resourceLinks: [
      { url: '/docs/tailwind-dictionary', title: 'docs' },
      { url: 'https://github.com/prosazhin/tailwind-dictionary', title: 'GitHub' },
      { url: 'https://www.npmjs.com/package/tailwind-dictionary', title: 'npm' },
    ],
  },
  'bank-money-time': {
    order: 9,
    size: 3,
    accent: true,
    first: false,
    tags: ['Design'],
    resourceLinks: [
      { url: 'https://www.behance.net/gallery/162935179/Bank-Money-Time', title: 'Behance' },
      {
        url: 'https://www.figma.com/file/7HuX8PSw3MGgT9oracTIkT/bank-money-time?node-id=519%3A2',
        title: 'Figma',
      },
    ],
  },
  'telegram-assistent-bot': {
    order: 7,
    size: 2,
    accent: false,
    first: false,
    tags: ['Development'],
    resourceLinks: [
      { url: 'https://github.com/prosazhin/telegram-assistent-bot', title: 'GitHub' },
    ],
  },
  'telegram-access-permission-bot': {
    order: 8,
    size: 2,
    accent: false,
    first: false,
    tags: ['Development'],
    resourceLinks: [
      {
        url: 'https://github.com/prosazhin/telegram-access-permission-bot',
        title: 'GitHub',
      },
    ],
  },
  'shake-to-mind': {
    order: 10,
    size: 3,
    accent: true,
    first: false,
    tags: ['Design'],
    resourceLinks: [
      { url: 'https://www.behance.net/gallery/162934819/motaj-na-um', title: 'Behance' },
      {
        url: 'https://www.figma.com/file/URHdCrgObqrdnGe6Vp1pF6/shake-to-mind?node-id=28%3A2',
        title: 'Figma',
      },
    ],
  },
});

export default projects;
