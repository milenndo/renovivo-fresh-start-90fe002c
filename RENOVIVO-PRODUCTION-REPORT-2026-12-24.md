# Renovivo — отчет за публикуване, 24.12.2026

**Статус:** публикувано на https://www.renovivo.bg и проверено на живия домейн.
**Непотвърдено:** получаването на реален тестов имейл в office@renovivo.bg (вж. „Тестов имейл“).

## Версия

| | |
|---|---|
| Commit в `main` | `e057683663fee2a51eee0245a4d5bb576e3ee304` |
| Обединяващ PR | [#14](https://github.com/milenndo/renovivo-fresh-start-90fe002c/pull/14) |
| Включени PR | [#11](https://github.com/milenndo/renovivo-fresh-start-90fe002c/pull/11), [#13](https://github.com/milenndo/renovivo-fresh-start-90fe002c/pull/13) |
| Production deployment | [dpl_58dKQbpbXcCfrytvfQZihW65DTe1](https://vercel.com/milenndo-4975s-projects/renovivo-fresh-start-90fe002c/58dKQbpbXcCfrytvfQZihW65DTe1) |
| Проверка на живия сайт | [GitHub Actions 51585159336](https://github.com/milenndo/renovivo-fresh-start-90fe002c/actions/runs/51585159336) |
| Предишна версия за връщане | `dc5c47b`, [dpl_GyvHWMvHsTL2wGDF9pxQsMpJd4YA](https://vercel.com/milenndo-4975s-projects/renovivo-fresh-start-90fe002c/GyvHWMvHsTL2wGDF9pxQsMpJd4YA) |

Самият отчет е добавен след това с отделен commit, който не променя сайта.

## Изпълнени задачи

**P0**
- Прегледани `main`, клоновете, отворените PR, deployments и архитектурата. `AGENTS.md` няма в хранилището; ползван е `CLAUDE.md`.
- Проверени `/contact`, `/konsultacia`, `/bezplatna-oferta` и `/api/send-inquiry`, CAPTCHA и настройките за имейл.
- Отстранени дефекти:
  - при изтекла CAPTCHA формата се заключваше; сега клиентът потвърждава отново и изпраща;
  - клиентът не виждаше номер на запитването; вече го вижда, а същият номер е в служебния имейл;
  - страницата за поверителност описваше стар път на заявките;
  - проверката на `main` в GitHub беше червена поне от 17.12 заради преместена страница и липсващи структурирани данни на `/konsultacia`.
- Мобилната навигация от PR #13 е проверена и публикувана.

**P1**
- Счупени адреси: `/services/full-renovation` → `/services`, `/services/kitchen` → `/services/custom-furniture`.
- Страниците за основен ремонт и довършителни работи в София имат отделно съдържание, заглавия, описания и пътища към консултация (от PR #13).
- Проверени canonical, sitemap, robots.txt, метаданни, H1 и вътрешни връзки.
- Измерване: сървърът записва всяко прието запитване само с тип форма и номер. Без бисквитки и без лични данни, затова не е нужно ново съгласие. В Resend имейлите носят етикет `form` за броене по форма. Логовете във Vercel се пазят кратко, затова за месечен брой ползвайте Resend или пощата. Източникът на клиента (реклама, търсене) не се измерва.

## Резултати от тестовете

| Проверка | Резултат |
|---|---|
| Автоматични тестове, вкл. грешките и успеха на API за запитвания | 32/32 |
| Build | успешен, 57 страници |
| SEO проверка | 57/57 страници, 0 критични, 0 високи |
| Chrome: 9 страници на 360, 390, 768 и 1440 px, меню и двете форми | 249/249 |
| ESLint за `api`, `scripts`, `edition` | 0 грешки, 17 предупреждения |
| Мобилна скорост, лабораторно (Lighthouse, локален сървър) | начало 95, консултация 97, основен ремонт 94 |

Във формите при Chrome проверките CAPTCHA и пощата са локални заместители. Те доказват логиката на формите, не реална доставка. Скоростта е лабораторна, не от реални посетители.

**На живия домейн след публикуването**
- 57 от 57 адреса в sitemap отговарят с 200.
- Основните страници са с по един H1, верен canonical и без `noindex`.
- `/nov-dizain` → `/` работи, както и останалите пренасочвания; несъществуваща страница връща 404.
- `/api/send-inquiry`: настроен; без CAPTCHA отказва с 400, с невалидна CAPTCHA отказва с 422.
- Няма записани грешки във Vercel за часа около публикуването.

## Тестов имейл

**Няма доказателство за получен имейл.** Реалното изпращане изисква човек да реши CAPTCHA, а тя не е заобикаляна. Достъпът до Gmail през връзката изисква нов вход, така че и пощата не е проверена. Потвърдено е само, че ключовете за поща и CAPTCHA са зададени.

Как да се довърши:
1. Отворете https://www.renovivo.bg/konsultacia и изпратете запитване с описание `RNV-TEST-20261224`.
2. Запишете номера от зеленото съобщение.
3. Потвърдете, че в office@renovivo.bg (и в спам) има имейл със същия номер.

## Постоянна автоматизация

- **Преди публикуване:** тестовете, SEO и съдържанието са част от `npm run build`. Vercel изпълнява същата команда, затова при грешка старата версия остава на живо.
- **При PR и при `main`:** Chrome проверява мобилното меню и формите.
- **След публикуване и всеки ден:** проверка на живия домейн и на готовността на пощата. Не изпраща запитвания.
- **Връщане на предишна версия:** при критична повреда, потвърдена два пъти. Скриптът е готов, но **не е активен**, докато няма `VERCEL_TOKEN` в GitHub Secrets. Изпробвано е разпознаването на счупен сайт; самото връщане не е изпробвано.

## Оставащи проблеми

1. Реалният тестов имейл (горе).
2. `VERCEL_TOKEN` за автоматичното връщане. Дотогава се прави ръчно: Vercel → Deployments → Instant Rollback.
3. `main` не е защитен: Chrome проверката се вижда в PR, но не спира merge. Промяната е на права и не е правена.
4. Калкулаторът и бюджетните страници показват суми, а `CLAUDE.md` казва „без цени“. Нужно е решение на собственика.
5. Старото React приложение (`/_app.html`, неиндексирано) има 29 заварени грешки от ESLint, които не засягат публичните страници.
6. Отворените PR #1, #4, #5 и #8 не са пипани.

## Променени файлове

- Форми и API: `api/send-inquiry.js`, `edition/inquiry.js`, `edition/offer-inquiry.js`, `edition/inquiry-delivery.js`
- Страници: `edition/site.tsx`, `edition/collection.tsx`, `edition/scope.tsx`, `edition/client-scenario-cards.tsx`, `edition/client-scenarios.js`, `public/konsultacia/index.html`, `src/content/blog-2026/remont-ceni.md`
- Стил и навигация: `public/edition/site.css`, `public/edition/site.js`, `public/edition/collection.css`, `public/edition/stages-sofia.webp`
- Проверки: `scripts/{send-inquiry,client-journey,seo-check}.test.mjs`, `scripts/{seo-check,verify-prerender,verify-browser,smoke-production,rollback-production}.mjs`
- Настройки: `package.json`, `vercel.json`, `.github/workflows/prerender-deploy.yml`
- Документи: `docs/CLIENT-JOURNEY-V3.md`, `docs/SEO-RELEASE-STANDARD.md`, `CLAUDE.md`, този отчет
