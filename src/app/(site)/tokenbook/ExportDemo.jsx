'use client';

import CodeBlock from '@/components/CodeBlock';
import { outputs } from '@/data/tokenbook';
import { Tab, Tabs } from '@prosazhin/pbcomponents';
import clsx from 'clsx';

export default function ExportDemo({ labels }) {
  return (
    <Tabs
      theme='line'
      aria-label={labels.label}
    >
      {outputs.map(({ title, file, code }) => (
        <Tab
          key={file}
          label={title}
        >
          <CodeBlock
            file={file}
            code={code}
            className='mt-20'
            preClassName='box-content h-[10lh] overflow-y-auto'
            wrap={false}
          />
          {/* Подписи занимают одну ячейку, её высоту задаёт самая длинная. */}
          <div className='text-t14 text-basic-400 mt-12 grid [overflow-wrap:anywhere]'>
            {outputs.map((format) => (
              <p
                key={format.file}
                className={clsx('col-start-1 row-start-1', format.title !== title && 'invisible')}
              >
                {labels.notes[format.title]}
              </p>
            ))}
          </div>
        </Tab>
      ))}
    </Tabs>
  );
}
