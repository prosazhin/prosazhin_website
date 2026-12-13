import CodeBlock from '@/components/CodeBlock';
import ContactSection from '@/components/ContactSection';
import LinkList from '@/components/LinkList';
import ProductIntro from '@/components/ProductIntro';
import SectionHeader from '@/components/SectionHeader';
import { initTranslations } from '@/i18n';
import { getLocale } from '@/utils/get-locale';
import getMetadata from '@/utils/get-metadata';
import { Container } from '@prosazhin/pbcomponents';
import ThemeDemo from './components/ThemeDemo';
import TokensDemo from './components/TokensDemo';

const formatIndex = (index) => String(index + 1).padStart(2, '0');

const TailwindDictionaryPage = async () => {
  const locale = await getLocale();
  const { t } = await initTranslations(locale);
  const { INSTALL_COMMAND, links, demoInput, demoOutput, steps } =
    await import('@/data/tailwind-dictionary');

  const tr = (key, options) => t(key, { ns: 'tailwind-dictionary', ...options });
  const list = (key) => tr(key, { returnObjects: true });
  const toLinks = (keys, ns) => keys.map((key) => ({ title: tr(`${ns}.${key}`), url: links[key] }));

  const docsButtons = [
    { title: tr('cta.playground'), url: links.playground, primary: true },
    { title: tr('cta.docs'), url: links.docs },
  ];

  const stepItems = list('steps.items').map((step, index) => {
    const { link, ...rest } = steps[index];
    return { ...step, ...rest, links: link && toLinks([link], 'steps.links') };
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
            links={toLinks(['github', 'npm', 'changelog'], 'cta.links')}
          />
          {/* Демо: токены на входе и тема на выходе, с переключателем версии Tailwind */}
          <section className='desktop:gap-y-32 flex w-full flex-col gap-y-24'>
            <h2 className='text-h24 desktop:text-h32 text-basic-400'>{tr('demo.title')}</h2>
            <TokensDemo
              input={demoInput}
              output={demoOutput}
              labels={{
                input: tr('demo.input'),
                inputFile: tr('demo.inputFile'),
                output: tr('demo.output'),
                version: tr('demo.version'),
              }}
            />
          </section>
        </div>

        {/* Темы: живой пример на стилях сайта */}
        <section className='desktop:gap-y-32 flex w-full flex-col gap-y-24'>
          <SectionHeader
            title={tr('themes.title')}
            description={tr('themes.description')}
          />
          <ThemeDemo
            labels={{
              label: tr('themes.label'),
              light: tr('themes.light'),
              dark: tr('themes.dark'),
              ...list('themes.card'),
            }}
          />
        </section>

        {/* Из Figma в код: отступ до списка шагов как в «Как это устроено» на дизайн-системе */}
        <section className='desktop:gap-y-56 flex w-full flex-col gap-y-32'>
          <SectionHeader
            title={tr('steps.title')}
            description={tr('steps.description')}
          />
          <ol className='flex w-full flex-col'>
            {stepItems.map((step, index) => (
              <li
                key={step.title}
                className='border-secondary-200 lg-min:grid-cols-[96px_minmax(0,5fr)_minmax(0,6fr)] lg-min:gap-x-40 grid grid-cols-1 gap-y-16 border-t py-32'
              >
                <span className='text-h24 desktop:text-h32 text-primary-300 font-mono'>
                  {formatIndex(index)}
                </span>
                <div className='flex max-w-[560px] flex-col gap-y-20'>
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
                <CodeBlock
                  file={step.file}
                  code={step.code}
                  wrap={false}
                />
              </li>
            ))}
          </ol>
        </section>

        <section className='border-secondary-200 flex flex-col gap-20 border-t pt-32'>
          <h2 className='text-h24 desktop:text-h32 text-basic-400'>{tr('proof.title')}</h2>
          <p className='text-t16 text-basic-400 max-w-[760px]'>{tr('proof.text')}</p>
          <LinkList
            items={toLinks(['designSystem', 'pbstylesConfig'], 'proof.links')}
            size='m'
          />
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
    title: `${t('tailwind-dictionary:metaTitle')} | ${t('metaTitle')}`,
    description: t('tailwind-dictionary:metaDescription'),
    pathname: '/tailwind-dictionary',
  });
}

export default TailwindDictionaryPage;
