import ActionButtons from '@/components/ActionButtons';
import CodeBlock from '@/components/CodeBlock';
import CopyCommand from '@/components/CopyCommand';
import { pbstylesCatalog } from '@/data/projects';
import { getTheme } from '@/utils/get-theme';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import CliDemo from './CliDemo';
import ExportDemo from './ExportDemo';

export default async function Features({ t, locale }) {
  const theme = await getTheme();
  const features = t('features', { returnObjects: true });
  const ru = locale === 'ru';
  const demo = pbstylesCatalog[locale];
  const sections = [
    { id: 'catalog', docs: 'catalog', example: demo + 'tokens/', width: 1960, height: 1148 },
    { id: 'import', docs: 'import', height: ru ? 1174 : 1138 },
    {
      id: 'editor',
      docs: ru ? 'catalog#изменить-значение' : 'catalog#edit-a-value',
      command: 'dev',
      width: 1085,
      height: 1117,
    },
    { id: 'audit', docs: 'audit', example: demo + 'audit/', height: 1409 },
    { id: 'export', docs: 'export', example: '/docs/tokenbook/tokens-and-themes' },
    {
      id: 'rules',
      docs: ru ? 'catalog#добавить-правило' : 'catalog#add-a-rule',
      compact: true,
      height: 343,
    },
    {
      id: 'languages',
      docs: ru ? 'workflow#языки-интерфейса' : 'workflow#interface-languages',
      compact: true,
      height: 1029,
    },
    {
      id: 'publish',
      docs: 'workflow',
      command: 'build',
      example: demo,
      compact: true,
      height: 655,
    },
    {
      id: 'context',
      docs: 'context',
      example: demo + 'ai/',
      compact: true,
    },
    { id: 'cli', docs: ru ? 'audit#журнал-и-ci' : 'audit#changelog-and-ci' },
  ];
  return (
    <div className='desktop:gap-y-96 lg-min:grid-cols-2 grid min-w-0 gap-x-48 gap-y-72'>
      {sections.map(({ id, docs, example, command, compact, width = 1309, height }) => {
        const section = features[id];
        const src = '/tokenbook/screens/' + id + '-' + locale + '-' + theme + '.webp';
        return (
          <section
            key={id}
            id={id}
            className={clsx(
              'grid min-w-0 content-start gap-24',
              !compact && 'lg-min:col-span-2',
              ['import', 'editor', 'audit', 'export'].includes(id) &&
                'lg-min:grid-cols-2 lg-min:items-center lg-min:gap-48'
            )}
          >
            <div
              className={clsx(
                'text-t16 desktop:text-t20 flex min-w-0 flex-col items-start gap-16',
                id === 'catalog' && 'max-w-[800px]'
              )}
            >
              <h2 className='text-h24 desktop:text-h32 tracking-[-0.02em] text-balance'>
                {section.title}
              </h2>
              <p className='text-pretty'>{section.intro}</p>
              {section.code && <p className='text-pretty'>{section.code}</p>}
              {section.report && (
                <p
                  id='contrast'
                  className='text-pretty'
                >
                  {section.report}
                </p>
              )}
              {command && (
                <CopyCommand
                  command={'npx tokenbook ' + command}
                  copyLabel={t('copy')}
                  copiedLabel={t('copied')}
                />
              )}
              {id !== 'cli' && (
                <div className='flex flex-wrap items-center gap-x-20 gap-y-12'>
                  {example && <ActionButtons items={[{ title: section.example, url: example }]} />}
                  {example ? (
                    <Link
                      className='text-t16 text-primary-300 underline underline-offset-4 hover:no-underline'
                      href={'/docs/tokenbook/' + docs}
                    >
                      {section.link}
                    </Link>
                  ) : (
                    <ActionButtons
                      items={[{ title: section.link, url: '/docs/tokenbook/' + docs }]}
                    />
                  )}
                </div>
              )}
            </div>
            {id === 'export' && (
              <div className='lg-min:col-start-1 lg-min:row-start-1 min-w-0'>
                <ExportDemo labels={t('export', { returnObjects: true })} />
              </div>
            )}
            {id === 'context' && (
              <figure className='border-secondary-200 rounded-16 border p-20'>
                <figcaption className='text-t14 text-basic-300'>{section.caption}</figcaption>
                <blockquote className='text-t16 mt-8 text-pretty'>{section.prompt}</blockquote>
                <dl className='mt-20 grid grid-cols-2 gap-12'>
                  <div className='rounded-12 bg-[#2563eb] p-16 text-white'>
                    <dt className='text-t14'>{section.light}</dt>
                    <dd className='text-h24 mt-4'>{ru ? '5,17' : '5.17'}:1</dd>
                  </div>
                  <div className='rounded-12 bg-[#60a5fa] p-16 text-[#0f172a]'>
                    <dt className='text-t14'>{section.dark}</dt>
                    <dd className='text-h24 mt-4'>{ru ? '7,02' : '7.02'}:1</dd>
                  </div>
                </dl>
              </figure>
            )}
            {id === 'rules' && (
              <CodeBlock
                file='rules/index.md'
                code={section.markdown}
              />
            )}
            {height && (
              <a
                href={src}
                target='_blank'
                rel='noreferrer'
                title={t('zoom')}
                aria-label={t('zoom') + ' · ' + section.title}
                className={clsx(
                  'rounded-16 border-secondary-200 hover:border-primary-300 block min-w-0 cursor-zoom-in overflow-hidden border',
                  id === 'editor' && 'lg-min:col-start-1 lg-min:row-start-1'
                )}
              >
                <Image
                  unoptimized
                  src={src}
                  alt={section.title + ' · Tokenbook'}
                  width={width}
                  height={height}
                  className='h-auto w-full'
                />
              </a>
            )}
            {id === 'cli' && (
              <div className='min-w-0'>
                <CliDemo
                  labels={section}
                  checksUrl={'/docs/tokenbook/' + docs}
                  copy={t('copy')}
                  copied={t('copied')}
                />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
