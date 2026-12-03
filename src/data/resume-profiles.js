// Площадки, где опубликовано резюме. В интерфейсе не показывается — только llms.txt и llms-full.txt.
// url необязателен: у части площадок нет публичной ссылки на профиль, тогда указана только площадка (site).
// Версия резюме (профессия, язык) на площадках не зафиксирована.
const resumeProfiles = [
  {
    platform: 'hh.ru',
    site: 'https://hh.ru',
    url: 'https://sochi.hh.ru/resume/189bff75ff0ee32bed0039ed1f6d5345696862',
  },
  {
    platform: 'Habr Career',
    site: 'https://career.habr.com',
    url: 'https://career.habr.com/prosazhin',
  },
  {
    platform: 'LinkedIn',
    site: 'https://www.linkedin.com',
    url: 'https://www.linkedin.com/in/prosazhin',
  },
  {
    platform: 'Setka',
    site: 'https://setka.ru',
    url: 'https://setka.ru/users/f584462a-0840-48e9-a09f-7518b25c007b',
  },
  { platform: 'getmatch.ru', site: 'https://getmatch.ru' },
  { platform: 'hirehi.ru', site: 'https://hirehi.ru' },
];

export default resumeProfiles;
