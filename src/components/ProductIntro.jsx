import ActionButtons from '@/components/ActionButtons';
import CopyCommand from '@/components/CopyCommand';
import { ArrowUpRightIcon } from '@heroicons/react/20/solid';

const ProductIntro = ({ title, description, buttons, command, copyLabel, copiedLabel, links }) => (
  <header className='text-basic-400 desktop:gap-y-24 flex min-w-0 flex-col items-start gap-y-20'>
    <h1 className='text-h32 sm-min:text-h48 lg-min:text-h64 tracking-[-0.03em] text-balance [overflow-wrap:anywhere]'>
      {title}
    </h1>
    <p className='text-t16 desktop:text-t20 max-w-[760px] text-pretty'>{description}</p>
    <div className='flex w-full flex-wrap items-center gap-12'>
      <ActionButtons items={buttons} />
      <CopyCommand
        command={command}
        copyLabel={copyLabel}
        copiedLabel={copiedLabel}
      />
    </div>
    <ul className='text-t14 flex flex-wrap gap-x-20 gap-y-8'>
      {links.map(({ title, url }) => (
        <li key={url}>
          <a
            className='hover:text-primary-300 decoration-secondary-200 inline-flex items-center gap-4 underline underline-offset-4'
            href={url}
            target='_blank'
            rel='noreferrer'
          >
            {title}
            <ArrowUpRightIcon
              aria-hidden
              className='size-16'
            />
          </a>
        </li>
      ))}
    </ul>
  </header>
);

export default ProductIntro;
