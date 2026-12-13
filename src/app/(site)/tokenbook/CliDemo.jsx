'use client';

import ActionButtons from '@/components/ActionButtons';
import CopyCommand from '@/components/CopyCommand';
import { Tab, Tabs } from '@prosazhin/pbcomponents';

const commands = {
  checks: {
    check: 'check --strict',
    audit: 'audit',
    usage: 'usage ./src',
    diff: 'diff --git HEAD',
  },
  setup: { init: 'init', import: 'import css ./styles --out tokens', dev: 'dev' },
  build: { buildCheck: 'build --check', build: 'build', start: 'start --host 127.0.0.1 --no-mcp' },
  ai: { context: 'context --out docs-context', mcp: 'mcp --port 3100' },
};

export default function CliDemo({ labels, checksUrl, copy, copied }) {
  return (
    <Tabs
      theme='line'
      aria-label={labels.title}
    >
      {Object.entries(commands).map(([group, items]) => (
        <Tab
          key={group}
          label={labels.groups[group]}
        >
          <dl className='border-secondary-200 rounded-16 divide-secondary-200 mt-20 divide-y border'>
            {Object.entries(items).map(([key, command]) => (
              <div
                key={command}
                className='desktop:px-24 lg-min:grid-cols-2 grid items-center gap-12 p-16'
              >
                <dt className='flex min-w-0'>
                  <CopyCommand
                    command={'npx tokenbook ' + command}
                    copyLabel={copy}
                    copiedLabel={copied}
                  />
                </dt>
                <dd className='text-t16 text-pretty'>{labels.commands[key]}</dd>
              </div>
            ))}
          </dl>
          {group === 'checks' && (
            <div className='mt-20'>
              <ActionButtons items={[{ title: labels.link, url: checksUrl }]} />
            </div>
          )}
        </Tab>
      ))}
    </Tabs>
  );
}
