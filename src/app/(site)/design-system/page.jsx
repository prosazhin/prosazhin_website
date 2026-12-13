import CodeBlock from '@/components/CodeBlock';
import ContactSection from '@/components/ContactSection';
import LinkList from '@/components/LinkList';
import ProductIntro from '@/components/ProductIntro';
import SectionHeader from '@/components/SectionHeader';
import { initTranslations } from '@/i18n';
import { getLocale } from '@/utils/get-locale';
import getMetadata from '@/utils/get-metadata';
import { Badge, Button, Container } from '@prosazhin/pbcomponents';
import clsx from 'clsx';
import NextLink from 'next/link';

const formatIndex = (index) => String(index + 1).padStart(2, '0');

const DesignSystemPage = async () => {
  const locale = await getLocale();
  const { t } = await initTranslations(locale);
  const [
    { default: projectData },
    { INSTALL_COMMAND, ctaButtons, ctaLinks, libraries, flowSteps, cycleSteps },
  ] = await Promise.all([import('@/data/projects'), import('@/data/design-system')]);

  const tr = (key, options) => t(key, { ns: 'design-system', ...options });
  const list = (key) => tr(key, { returnObjects: true });

  const flowTitles = list('flow.items');

  const docsButtons = ctaButtons.map(({ key, ...rest }) => ({
    ...rest,
    title: tr(`cta.buttons.${key}`),
  }));
  const repoLinks = ctaLinks.map(({ key, url }) => ({ title: tr(`cta.links.${key}`), url }));

  // Карточка целиком ведёт на href проекта (по умолчанию — документация), поэтому эта
  // ссылка из тегов убирается. У tailwind-dictionary своя страница, и docs остаётся тегом.
  const projectsBySlug = projectData(locale);
  const libraryCards = libraries.map(({ slug, accent }) => {
    const { href, resourceLinks } = projectsBySlug[slug];
    const cardHref = href ?? resourceLinks[0].url;

    return {
      slug,
      accent,
      href: cardHref,
      role: tr(`libraries.items.${slug}.role`),
      description: tr(`libraries.items.${slug}.description`),
      links: resourceLinks
        .filter((link) => link.url !== cardHref)
        .map((link) => ({
          title: link.title === 'docs' ? tr('libraries.docs') : link.title,
          url: link.url,
        })),
    };
  });

  const steps = list('cycle.steps').map((step, index) => {
    const { links, ...rest } = cycleSteps[index];
    return {
      ...step,
      ...rest,
      links: links?.map(({ key, url }) => ({ title: tr(`cycle.links.${key}`), url })),
    };
  });

  return (
    <Container size='m'>
      <div className='desktop:gap-y-112 flex w-full flex-col gap-y-72'>
        <div className='desktop:gap-y-64 flex flex-col gap-y-40'>
          <ProductIntro
            title={tr('hero.title')}
            description={tr('hero.description')}
            buttons={docsButtons}
            command={INSTALL_COMMAND}
            copyLabel={tr('cta.copy')}
            copiedLabel={tr('cta.copied')}
            links={repoLinks}
          />
          <section className='rounded-24 bg-basic-50 desktop:p-32 flex flex-col gap-24 p-20'>
            <div className='flex flex-col gap-8'>
              <h2 className='text-h24 desktop:text-h32 text-basic-400'>{tr('flow.title')}</h2>
              <p className='text-t16 text-basic-400'>{tr('flow.text')}</p>
            </div>
            <ol className='grid grid-cols-1 min-[1200px]:grid-cols-[repeat(5,auto)]'>
              {flowSteps.map((step, index) => (
                <li
                  key={flowTitles[index]}
                  className='border-secondary-200 flex flex-wrap items-center justify-between gap-8 border-t py-12 min-[1200px]:flex-col min-[1200px]:items-start min-[1200px]:border-t-0 min-[1200px]:border-l min-[1200px]:px-12 min-[1200px]:first:border-0 min-[1200px]:first:pl-0'
                >
                  <span className='text-t14 text-basic-300'>{flowTitles[index]}</span>
                  <div className='flex min-h-48 flex-row items-center gap-x-8 min-[1200px]:mt-auto'>
                    {step.swatch && (
                      <span
                        aria-hidden='true'
                        className='rounded-8 bg-primary-300 size-24 shrink-0'
                      />
                    )}
                    {step.code && (
                      <code className='text-t14 text-basic-400 font-mono whitespace-nowrap'>
                        {step.code}
                      </code>
                    )}
                    {step.button && (
                      <Button
                        size='m'
                        color='primary'
                        theme='filled'
                        // Декоративная кнопка-пример: не фокусируется и скрыта от скринридеров.
                        tabIndex={-1}
                        aria-hidden='true'
                        className='max-xs:w-auto! pointer-events-none'
                      >
                        {tr('flow.button')}
                      </Button>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Библиотеки */}
        <section className='desktop:gap-y-32 flex w-full flex-col gap-y-24'>
          <SectionHeader
            title={tr('libraries.title')}
            description={tr('libraries.description')}
          />
          <ul className='md-min:grid-cols-2 grid w-full grid-cols-1 gap-16'>
            {libraryCards.map((library) => (
              <li
                key={library.slug}
                className={clsx(
                  'group rounded-24 desktop:p-40 relative flex flex-col gap-y-24 p-24 transition-colors duration-150',
                  library.accent
                    ? 'bg-basic-50 hover:bg-primary-50'
                    : 'border-secondary-200 hover:border-primary-300 border'
                )}
              >
                <div className='flex flex-col items-start gap-y-16'>
                  <Badge
                    size='s'
                    color={library.accent ? 'primary' : 'secondary'}
                    theme={library.accent ? 'light' : 'border'}
                  >
                    {library.role}
                  </Badge>
                  <div className='flex flex-col gap-y-8'>
                    <h3 className='text-h24 desktop:text-h32 text-basic-400 group-hover:text-primary-400 tracking-[-0.02em] transition-colors duration-150'>
                      {library.slug}
                    </h3>
                    <p className='text-t16 text-basic-400'>{library.description}</p>
                  </div>
                </div>
                {/* Ссылка растянута на всю карточку; теги-ссылки лежат поверх неё */}
                <NextLink
                  href={library.href}
                  aria-label={library.slug}
                  className='rounded-24 absolute inset-0 z-10'
                />
                <LinkList
                  items={library.links}
                  className='mt-auto'
                  itemClassName='relative z-20'
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Как это устроено */}
        <section className='desktop:gap-y-56 flex w-full flex-col gap-y-32'>
          <SectionHeader
            title={tr('cycle.title')}
            description={tr('cycle.description')}
          />
          <ol className='flex w-full flex-col'>
            {steps.map((step, index) => (
              <li
                key={step.title}
                className='border-secondary-200 lg-min:grid-cols-[96px_minmax(0,5fr)_minmax(0,6fr)] lg-min:gap-x-40 grid grid-cols-1 gap-y-16 border-t py-32'
              >
                <span className='text-h24 desktop:text-h32 text-primary-300 font-mono'>
                  {formatIndex(index)}
                </span>
                <div
                  className={clsx(
                    'flex max-w-[560px] flex-col gap-y-20',
                    !step.code && 'lg-min:col-span-2'
                  )}
                >
                  <div className='flex flex-col gap-y-8'>
                    <h3 className='text-tm24 text-basic-400'>{step.title}</h3>
                    <p className='text-t16 text-basic-400'>{step.text}</p>
                  </div>
                  {step.links && (
                    <LinkList
                      items={step.links}
                      size='m'
                    />
                  )}
                </div>
                {step.code && (
                  <CodeBlock
                    file={step.file}
                    code={step.code}
                  />
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Контакты */}
        <ContactSection
          title={tr('contact.title')}
          text={tr('contact.text')}
          emailLabel={tr('contact.email')}
          telegramLabel={tr('contact.telegram')}
        />
      </div>
    </Container>
  );
};

export async function generateMetadata() {
  const locale = await getLocale();
  const { t } = await initTranslations(locale);

  return getMetadata({
    locale,
    title: `${t('design-system:metaTitle')} | ${t('metaTitle')}`,
    description: t('design-system:metaDescription'),
    pathname: '/design-system',
  });
}

export default DesignSystemPage;
