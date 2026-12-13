import { componentReference } from '@/components/docs/component-reference';
import careerByType from '@/data/career';
import compilations from '@/data/compilations';
import contacts from '@/data/contacts';
import matrixData from '@/data/matrix';
import posts from '@/data/posts';
import projectData from '@/data/projects';
import resumeProfiles from '@/data/resume-profiles';
import skillsByType from '@/data/skills';
import { i18nConfig, initTranslations } from '@/i18n';
import { docsSource } from '@/lib/docs-source';
import { getFormatJobPeriod } from '@/utils/formatter';
import { buildProjectsBlock, PROFESSIONS } from '@/utils/resume';

const SITE_URL = 'https://prosazhin.dev';

const renderDetails = (details) =>
  details
    .map((detail) =>
      typeof detail === 'string'
        ? `- ${detail}`
        : [`- ${detail.text}`, ...(detail.items ?? []).map((item) => `  - ${item}`)].join('\n')
    )
    .join('\n');

// Полный текст сайта из тех же данных, что рендерят страницы: i18n-словари, src/data и MDX-документация.
// Язык — через ?lang=, без параметра — язык по умолчанию.
export async function GET(request) {
  const lang = request.nextUrl.searchParams.get('lang');
  const locale = lang && i18nConfig.locales.includes(lang) ? lang : i18nConfig.defaultLocale;
  const isRu = locale === 'ru';
  const abs = (path) => {
    const url = new URL(path, SITE_URL);
    if (url.origin === SITE_URL) url.searchParams.set('lang', locale);
    return url.href;
  };

  const { t } = await initTranslations(locale);

  const skills = t('skills:entries', { returnObjects: true }).map((entry) => {
    const tools = skillsByType[entry.type]?.tools ?? [];
    return `### ${entry.title}\n\n${entry.description}${tools.length ? `\n\n${tools.join(', ')}` : ''}`;
  });

  const careerEntries = t('career:entries', { returnObjects: true });
  const career = careerEntries
    .filter((entry) => entry.positions)
    .map((entry) => {
      const extra = careerByType[entry.type];
      const period = extra ? getFormatJobPeriod(extra.dateFrom, extra.dateTo, locale, t) : '';
      const positions = Object.entries(entry.positions).map(([type, summary]) => {
        const stack = extra?.positions.find((position) => position.type === type)?.stack ?? [];
        return [
          `#### ${t(`career:positions.${type}`)}`,
          summary,
          entry.details?.[type] && renderDetails(entry.details[type]),
          stack.length && `${isRu ? 'Стек' : 'Stack'}: ${stack.join(', ')}`,
        ]
          .filter(Boolean)
          .join('\n\n');
      });
      return [
        `### ${entry.title}${entry.subtitle ? ` — ${entry.subtitle}` : ''}`,
        [period, extra?.url].filter(Boolean).join(' · '),
        ...positions,
      ]
        .filter(Boolean)
        .join('\n\n');
    });

  const openSource = PROFESSIONS.map((profession) => {
    const block = buildProjectsBlock({ entries: careerEntries, careerByType, profession });
    if (!block) return '';
    return `- **${t(`jobTitle.${profession}`)}.** ${block.summary} ${isRu ? 'Стек' : 'Stack'}: ${block.stack.join(', ')}.`;
  }).filter(Boolean);

  const projectsBySlug = projectData(locale);
  const projects = t('projects:entries', { returnObjects: true })
    .map((entry) => ({ ...entry, extra: projectsBySlug[entry.slug] }))
    .sort((a, b) => a.extra.order - b.extra.order)
    .map(({ title, description, extra }) => {
      const links = [
        extra.href && `[${isRu ? 'Страница проекта' : 'Project page'}](${abs(extra.href)})`,
        ...extra.resourceLinks.map((link) => `[${link.title}](${abs(link.url)})`),
      ].filter(Boolean);
      return [`### ${title}`, description, links.join(' · ')].filter(Boolean).join('\n\n');
    });

  const competencies = PROFESSIONS.map((profession) => {
    const categories = t(`matrix:${profession}`, { returnObjects: true }).map((category) => {
      const ratings = category.competencies.map(({ id, title }) => {
        const rating = matrixData[profession][id];
        return `- ${title}${rating ? ` — ${rating}/4` : ''}`;
      });
      return `#### ${category.title}\n\n${ratings.join('\n')}`;
    });
    return [`### ${t(`pages:${profession}.title`)}`, ...categories].join('\n\n');
  });

  const services = Object.values(t('collaboration:help.items', { returnObjects: true })).map(
    ({ title, text, features }) =>
      `### ${title}\n\n${text}\n\n${features.map((feature) => `- ${feature}`).join('\n')}`
  );

  const docs = await Promise.all(
    docsSource.getPages(locale).map(async (page) => {
      const text = (await page.data.getText('processed')).replace(/\0([^\0]+)\0/g, (_, data) => {
        const { name, attributes } = JSON.parse(data);
        if (name === 'Card') {
          return `- [${attributes.title}](${abs(attributes.href)})${attributes.description ? `: ${attributes.description}` : ''}`;
        }
        if (name !== 'ComponentAPI') return '';

        const component = attributes.name;
        const reference = componentReference[component];
        if (!reference) return '';

        return [
          reference.parts &&
            `${isRu ? 'Составные части' : 'Compound parts'}: ${reference.parts.map((part) => `\`${component}.${part}\``).join(', ')}.`,
          ...[
            [isRu ? 'Параметры' : 'Parameters', reference.props.filter((prop) => !prop.demoOnly)],
            [isRu ? 'Возвращает' : 'Returns', reference.returns ?? []],
          ]
            .filter(([, props]) => props.length)
            .map(([title, props]) => {
              const rows = props.map((prop) => {
                const name = prop.part ? `${component}.${prop.part}.${prop.name}` : prop.name;
                const defaultValue =
                  prop.default === undefined
                    ? ''
                    : ` (${isRu ? 'по умолчанию' : 'default'}: \`${prop.default}\`)`;
                return `- \`${name}\`: \`${prop.type}\`${defaultValue}. ${prop[locale]}`;
              });
              return `**${title}**\n\n${rows.join('\n')}`;
            }),
        ]
          .filter(Boolean)
          .join('\n\n');
      });
      return [`### ${page.data.title}`, abs(page.url), page.data.description, text.trim()]
        .filter(Boolean)
        .join('\n\n');
    })
  );

  const { dateFrom, dateTo } = careerByType.opensource;
  const body = `# ${t('name')}

> ${t('metaDescription')}

${t('location')}. ${t('remote')}.

${isRu ? 'Краткий указатель' : 'Short index'}: [llms.txt](${abs('/llms.txt')}).

## ${t('cv.contacts')}

${contacts.map((contact) => `- [${contact.title}](${contact.url})`).join('\n')}

## ${t('footer.columns.about')}

- [${t('footer.links.resumeDeveloper')}](${abs('/')}), [PDF](${SITE_URL}/resume/cv-${locale}-developer.pdf)
- [${t('footer.links.resumeDesigner')}](${abs('/designer')}), [PDF](${SITE_URL}/resume/cv-${locale}-designer.pdf)

### ${isRu ? 'Резюме на других площадках' : 'Resume on other platforms'}

${resumeProfiles.map((profile) => `- [${profile.platform}](${profile.url ?? profile.site})`).join('\n')}

## ${t('footer.links.collaboration')}

[${t('collaboration:metaTitle')}](${abs('/collaboration')})

${t('collaboration:card.rows', { returnObjects: true })
  .map(({ label, value }) => `- ${label}: ${value}`)
  .join('\n')}

${services.join('\n\n')}

### ${t('collaboration:how.title')}

${t('collaboration:how.steps', { returnObjects: true })
  .map(({ title, text }, index) => `${index + 1}. **${title}.** ${text}`)
  .join('\n')}

## ${t('cv.skills')}

${skills.join('\n\n')}

## ${t('navCareer')}

${career.join('\n\n')}

## ${t('navMatrix')}

${isRu ? 'Самооценка навыков.' : 'Self-assessed skills.'} ${t('matrix:levels', {
    returnObjects: true,
  })
    .map(({ title }) => title)
    .join(' · ')}

${competencies.join('\n\n')}

## ${t('pages:projects.title')}

[${t('pages:projects.title')}](${abs('/projects')})

### ${t('footer.columns.openSource')}

${getFormatJobPeriod(dateFrom, dateTo, locale, t)}

${openSource.join('\n')}

${projects.join('\n\n')}

## ${t('projects:documentation')}

${docs.join('\n\n')}

## ${t('pages:posts.title')}

${posts.map((post) => `- [${post.title}](${post.url}): ${post.description}`).join('\n')}

## ${t('pages:links.title')}

[${t('pages:links.title')}](${abs('/links')})

### ${t('pages:compilations.title')}

${compilations.map(({ title, description }) => `- **${title}.** ${description}`).join('\n')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Language': locale,
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  });
}
