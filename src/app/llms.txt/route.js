import compilations from '@/data/compilations';
import contacts from '@/data/contacts';
import posts from '@/data/posts';
import projectData from '@/data/projects';
import resumeProfiles from '@/data/resume-profiles';
import { i18nConfig, initTranslations } from '@/i18n';
import { docsSource } from '@/lib/docs-source';

const SITE_URL = 'https://prosazhin.dev';

// Язык — через ?lang=, как и на страницах сайта (proxy не обрабатывает пути с точкой,
// поэтому куку здесь не читаем). Без параметра — язык по умолчанию.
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

  const projectsBySlug = projectData(locale);
  const projects = t('projects:entries', { returnObjects: true })
    .map((entry) => ({ ...entry, extra: projectsBySlug[entry.slug] }))
    .sort((a, b) => a.extra.order - b.extra.order)
    .map(({ title, description, extra }) => {
      const url = extra.href ?? extra.resourceLinks[0]?.url ?? '/projects';
      return `- [${title}](${abs(url)}): ${description}`;
    });

  const docs = docsSource
    .getPages(locale)
    .filter((page) => page.slugs.length === 1)
    .map((page) => {
      const description = page.data.description ? `: ${page.data.description}` : '';
      return `- [${page.data.title}](${abs(page.url)})${description}`;
    });

  const body = `# ${t('name')}

> ${t('metaDescription')}

${t('location')}. ${t('remote')}.

${isRu ? `[English](${SITE_URL}/llms.txt?lang=en)` : `[Русский](${SITE_URL}/llms.txt?lang=ru)`}

## ${t('footer.columns.about')}

- [${t('footer.links.resumeDeveloper')}](${abs('/')}): ${t('jobTags.developer', { joinArrays: ', ' })}. [PDF](${SITE_URL}/resume/cv-${locale}-developer.pdf)
- [${t('footer.links.resumeDesigner')}](${abs('/designer')}): ${t('jobTags.designer', { joinArrays: ', ' })}. [PDF](${SITE_URL}/resume/cv-${locale}-designer.pdf)
- [${t('navCareer')}](${abs('/#career')}): ${isRu ? 'Опыт работы, роли и результаты.' : 'Work history, roles, and outcomes.'}
- [${t('pages:developer.title')}](${abs('/#matrix')}): ${isRu ? 'Самооценка навыков фронтенд-разработки.' : 'Self-assessed frontend development skills.'}
- [${t('pages:designer.title')}](${abs('/designer#matrix')}): ${isRu ? 'Самооценка навыков продуктового дизайна.' : 'Self-assessed product design skills.'}
- [${t('footer.links.collaboration')}](${abs('/collaboration')}): ${t('collaboration:metaDescription')}
- [llms-full.txt](${abs('/llms-full.txt')}): ${isRu ? 'Подробный опыт, навыки, проекты и тексты документации.' : 'Detailed experience, skills, projects, and documentation.'}

## ${t('cv.contacts')}

${contacts
  .filter(
    ({ title, url }) => url.startsWith('mailto:') || title === 'Telegram' || title === 'GitHub'
  )
  .map(({ title, url }) => `- [${title}](${url})`)
  .join('\n')}

## ${t('pages:projects.title')}

${projects.join('\n')}

## ${t('projects:documentation')}

- [${t('footer.links.designSystem')}](${abs('/design-system')})
- [${t('footer.links.tailwindDictionary')}](${abs('/tailwind-dictionary')})
${docs.join('\n')}

## ${t('pages:posts.title')}

${posts.map((post) => `- [${post.title}](${post.url}): ${post.description}`).join('\n')}

## ${isRu ? 'Резюме на других площадках' : 'Resume on other platforms'}

${resumeProfiles.map((profile) => `- [${profile.platform}](${profile.url ?? profile.site})`).join('\n')}

## Optional

- [${t('pages:links.title')}](${abs('/links')})
- [${t('privacyPolicy')}](${abs('/privacy')})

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
