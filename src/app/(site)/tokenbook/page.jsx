import ContactSection from '@/components/ContactSection';
import ProductIntro from '@/components/ProductIntro';
import projectData, { pbstylesCatalog } from '@/data/projects';
import { INSTALL_COMMAND } from '@/data/tokenbook';
import { initTranslations } from '@/i18n';
import { getLocale } from '@/utils/get-locale';
import getMetadata from '@/utils/get-metadata';
import { Container } from '@prosazhin/pbcomponents';
import Image from 'next/image';
import Features from './Features';

export default async function TokenbookPage() {
  const locale = await getLocale();
  const { i18n } = await initTranslations(locale);
  const t = i18n.getFixedT(locale, 'tokenbook');
  return (
    <Container size='m'>
      <div className='desktop:gap-y-96 flex w-full flex-col gap-y-72'>
        <ProductIntro
          title={
            <>
              <span className='sr-only'>Tokenbook</span>
              <Image
                src='/tokenbook/logo.svg'
                width={434}
                height={63}
                alt=''
                className='h-auto w-[434px] max-w-full [.dark_&]:hidden'
                loading='eager'
              />
              <Image
                src='/tokenbook/logo-on-dark.svg'
                width={434}
                height={63}
                alt=''
                className='hidden h-auto w-[434px] max-w-full [.dark_&]:block'
                loading='eager'
              />
            </>
          }
          description={t('description')}
          buttons={[
            { title: t('docs'), url: '/docs/tokenbook', primary: true },
            { title: t('example'), url: pbstylesCatalog[locale] },
          ]}
          command={INSTALL_COMMAND}
          copyLabel={t('copy')}
          copiedLabel={t('copied')}
          links={projectData(locale).tokenbook.resourceLinks.filter(
            ({ url }) => url.startsWith('https://') && url !== pbstylesCatalog[locale]
          )}
        />
        <Features
          t={t}
          locale={locale}
        />
        <ContactSection
          title={t('contact.title')}
          text={t('contact.text')}
          emailLabel={t('contact.email')}
          telegramLabel='Telegram'
        />
      </div>
    </Container>
  );
}

export async function generateMetadata() {
  const locale = await getLocale();
  const { t } = await initTranslations(locale);
  return getMetadata({
    locale,
    title: `${t('tokenbook:metaTitle')} | ${t('metaTitle')}`,
    description: t('tokenbook:description'),
    pathname: '/tokenbook',
  });
}
