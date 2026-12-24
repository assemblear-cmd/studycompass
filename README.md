# StudyCompass — studycompass.cl

Каталог международных стипендий и грантов, на которые можно подать заявку из Чили, и гиды
об учёбе за рубежом: поступление, бесплатное обучение, стипендии, стажировки.
Статический сайт на трёх языках — испанский (`/`), английский (`/en/`) и русский (`/ru/`) — без фреймворков и без npm-зависимостей;
хостинг — бесплатный тариф Cloudflare (Workers со статическими файлами).

## Что внутри

| Путь | Назначение |
| --- | --- |
| `src/data/programs.mjs` | Каталог программ (тексты на испанском), списки уровней, стран, языков обучения. **Основное место для правок контента.** |
| `src/guides/` | Гиды — страницы под поисковые запросы: тексты в `es.mjs`, `en.mjs`, `ru.mjs`, общая логика и описание формата — в `index.mjs`. |
| `src/becas/` | Страницы стипендий `/becas/…` и хабы: тексты по языкам (пока `es/`), шаблоны — в `pages.mjs`, логика и описание формата — в `index.mjs`. |
| `src/i18n/` | Тексты интерфейса, FAQ и чек-листы на `es`, `en`, `ru`; в `en.mjs` и `ru.mjs` — ещё и переводы программ. |
| `src/site.mjs` | Название, домен, контактный e-mail, ID аналитики, коды подтверждения для поисковиков. |
| `src/page.mjs` | HTML-шаблоны: главная, «Идёт приём заявок», гид и 404; мета-теги, hreflang и структурированные данные. |
| `src/lib/` | Шаблонизатор с автоэкранированием (`html.mjs`) и разметка текстов гидов — ссылки и полужирный (`rich.mjs`). |
| `src/styles.css`, `src/app.js` | Стили (чёрно-белые, системный шрифт) и клиентский скрипт (фильтры, текущий месяц). |
| `src/analytics.js` | Google Analytics 4; подключается, только если задан `googleTag` в `src/site.mjs`. |
| `src/static/` | Копируется в сборку как есть: иконки, `_headers`, `og.jpg`. |
| `scripts/build.mjs` | Сборка `src/` → `dist/`, включая `sitemap.xml` и `robots.txt`. |
| `scripts/serve.mjs` | Локальный предпросмотр `dist/`. |
| `scripts/indexnow.mjs` | Отправка адресов страниц в IndexNow (Bing, Яндекс). |
| `scripts/make-images.mjs` | Перегенерация `og.jpg` и PNG-иконок (нужен Playwright, только для разработки). |
| `wrangler.jsonc` | Конфигурация Cloudflare Workers (только статика). |
| `test/` | Юнит-тесты (`node --test`). |

## Команды

Нужен Node.js 20+.

```bash
npm run build
```

```bash
npm run preview
```

```bash
npm test
```

`npm run preview` собирает сайт и поднимает его на `http://127.0.0.1:4173` с тем же
Content-Security-Policy, что и в продакшене.

## Страницы

| Страница | es | en | ru |
| --- | --- | --- | --- |
| Главная (весь каталог) | `/` | `/en/` | `/ru/` |
| Идёт приём заявок | `/abiertas/` | `/en/open/` | `/ru/open/` |
| Гид «Учёба за рубежом» | `/estudiar-en-el-extranjero/` | `/en/study-abroad/` | `/ru/ucheba-za-rubezhom/` |
| Гид «Поступление за рубеж» | `/como-postular-a-una-universidad-en-el-extranjero/` | `/en/how-to-apply-to-university-abroad/` | `/ru/postuplenie-za-rubezh/` |
| Гид «Учиться бесплатно» | `/estudiar-gratis-en-el-extranjero/` | `/en/study-abroad-for-free/` | `/ru/uchitsya-besplatno/` |
| Гид «Стипендии в университетах» | `/becas-universitarias/` | `/en/university-scholarships/` | `/ru/stipendii-v-universitetah/` |
| Гид «Как получить стипендию» | `/como-conseguir-una-beca/` | `/en/how-to-get-a-scholarship/` | `/ru/kak-poluchit-stipendiyu/` |
| Гид «Стажировки в университетах» | `/pasantias-en-universidades/` | `/en/university-internships-abroad/` | `/ru/stazhirovki-v-universitetah/` |
| Все стипендии списком | `/becas/` | — | — |
| Страницы стипендий (15) | `/becas/{id}/` | — | — |
| Хабы по уровню | `/becas/nivel/{magister,doctorado,pregrado,investigacion}/` | — | — |
| Хаб полных стипендий | `/becas/cobertura/completa/` | — | — |
| Хабы по направлению | `/becas/destino/{europa,espana,alemania,canada}/` | — | — |

Раздел `/becas/` есть только на испанском. Переключатель языка на его страницах ведёт на главную
другого языка, `hreflang` у них нет.

Кнопка «Идёт приём заявок» в шапке ведёт на список программ, у которых текущий месяц входит
в `months`. Список считается в браузере по дате посетителя, поэтому сайт не нужно пересобирать
каждый месяц. Оба списка фильтруются по уровню, стране, покрытию и языку обучения; в фильтрах
показываются только те значения, которые есть хотя бы у одной программы.

## Как добавить или изменить программу

1. Откройте `src/data/programs.mjs` и добавьте объект в массив `programs`
   (поля описаны в начале файла; `months` — месяцы, когда обычно открыт приём заявок,
   `lang` — языки обучения, `levels` — уровни).
2. Добавьте переводы этой программы (с тем же `id`) в `src/i18n/en.mjs` и `src/i18n/ru.mjs`.
3. Если страны, уровня или языка ещё нет — добавьте id в список в `programs.mjs`
   и подпись в каждый из трёх файлов `src/i18n/`.
4. Обновите `reviewed` в `programs.mjs` и `reviewedLabel` в файлах `src/i18n/` — дата показывается на сайте.
5. `npm test && npm run build`.

Сборка упадёт с понятной ошибкой, если в данных чего-то не хватает, перевод пропущен
или ссылка не `https`.

**Важно.** Все факты в карточках проверены по официальным источникам в декабре 2026 года.
Условия программ меняются ежегодно — карточки стоит перепроверять хотя бы раз в полгода.

## Страницы стипендий и хабы

Страницу `/becas/{id}/` получает программа каталога, у которой есть файл `src/becas/es/{id}.mjs`.
Сейчас их пятнадцать: `becas-chile-doctorado`, `chevening`, `csc`, `daad`, `eiffel`, `elap`, `erasmus-mundus`,
`fulbright`, `fundacion-carolina`, `gks`, `mext`, `oea`, `stipendium-hungaricum`, `swiss-excellence`, `turkiye-burslari`. У остальных программ ссылка ведёт на официальный сайт.

**Добавить страницу программы**

1. Программа должна быть в каталоге. Её `id` станет адресом и `program_id` в аналитике, поэтому
   после публикации его не меняют. `nivel`, `cobertura` и `destino` заняты хабами.
2. Создайте `src/becas/es/{id}.mjs` по образцу соседнего файла (поля описаны в начале `src/becas/index.mjs`)
   и подключите его в `src/becas/es/index.mjs`.
3. `npm test && npm run build`. Ссылки из карточек, хабов, `/becas/` и запись в sitemap появятся сами.
   В тесте «scholarship pages and hubs are complete» поправьте ожидаемое число страниц.

Сборка остановится, если на странице меньше 600 слов, пуст один из разделов, описание не 140–160 знаков,
вопросов не 4–6 или нет официальных источников.

**Добавить хаб.** Правило отбора — в `hubSets` в `src/becas/index.mjs`, тексты — в `src/becas/es/hubs.mjs`.
В хабе должно быть не меньше трёх программ. Число программ подставляется вместо `{n}`.

**Добавить язык.** Создайте папку по образцу `src/becas/es/` и впишите её в `byLocale` в `src/becas/index.mjs`.

**Обновлять даты.** Состояние «открыт / закрыт / ещё не открыт» браузер считает сам по `opens` и `closes`
в поле `calls`. Когда выходят условия нового цикла, обновите в файле программы `calls`, `status`,
`calendar`, `year` и `checked` (дата проверки: видна на странице и уходит в sitemap), а в каталоге —
`window` и `note`. Проверяйте страницу за месяц до обычного открытия приёма:

| Когда | Что перепроверить |
| --- | --- |
| Январь | `fulbright` (магистратура), `gks` (магистратура и PhD), `oea` (срок AGCID), `stipendium-hungaricum`, `turkiye-burslari` (выход общего объявления), `fundacion-carolina` (новый приём), `elap` (объявление Канады), `daad` (работает ли портал после кибератаки, срок 11 марта) |
| Март | `becas-chile-doctorado`, `mext` |
| Май | `daad` (докторантура, приём с 1 июня), `anid-daad` в каталоге |
| Июль | `chevening`, `fulbright` (PhD BIO), `swiss-excellence`, `anid-daad` в каталоге |
| Август | `gks` (бакалавриат) |
| Сентябрь | `eiffel` (внутренние сроки университетов) |
| Октябрь | `csc`, `erasmus-mundus` |
| Декабрь | `mext` (учителя), `stipendium-hungaricum`, `oea`, `elap`, `turkiye-burslari` |

## Гиды и SEO

### Какой запрос ведёт на какую страницу

Под каждую группу поисковых запросов есть отдельная страница на каждом из трёх языков:
поисковик показывает страницу, которая отвечает на запрос целиком, а не каталог «обо всём».

| Запросы | Страница |
| --- | --- |
| учёба за рубежом · estudiar en el extranjero · study abroad | Гид «Учёба за рубежом» |
| поступление за рубеж, поступить в университет, как поступить за рубеж · cómo postular a una universidad · how to apply to university abroad | Гид «Поступление за рубеж» |
| учиться бесплатно · estudiar gratis · study abroad for free | Гид «Учиться бесплатно» |
| стипендии в университетах · becas universitarias · university scholarships | Гид «Стипендии в университетах» и главная (каталог) |
| как получить стипендию · cómo conseguir una beca · how to get a scholarship | Гид «Как получить стипендию» |
| стажировки в университетах · pasantías en universidades · university internships | Гид «Стажировки в университетах» |
| beca chevening, becas mext, beca gks corea и другие названия программ | Страница программы `/becas/{id}/` |
| becas para estudiar en europa, becas de magíster en el extranjero, becas completas | Хаб |

Ключевая фраза стоит в адресе, `<title>`, описании, заголовке `h1` и первом абзаце гида.
Гиды ссылаются друг на друга и на каталог с уже выбранным фильтром; главная и подвал каждой
страницы ссылаются на все гиды.

### Что сборка делает для поисковиков

- У каждой страницы свои `<title>` и описание, канонический адрес и ссылки `hreflang`
  на её версии на `es`, `en`, `ru` (`x-default` — испанская). Если версия одна, `hreflang` не ставится.
- `sitemap.xml` перечисляет все 49 страниц с языковыми версиями и датой изменения.
- Структурированные данные (JSON-LD): на главной — `WebSite`, `ItemList`, `FAQPage`;
  в гидах и на страницах стипендий — `Article`, `BreadcrumbList`, `FAQPage`;
  в хабах — `ItemList`, `BreadcrumbList`.
- `robots.txt` открывает сайт всем роботам; для Яндекса перечислены параметры адреса
  (`Clean-param`), которые не меняют страницу: фильтры каталога и рекламные метки.
- Сборка останавливается, если заголовок гида длиннее 60 знаков, описание выходит за
  110–165 знаков, адреса повторяются или в каком-то языке не хватает раздела.

### Как изменить или добавить гид

Формат описан в начале `src/guides/index.mjs`.

- **Изменить текст.** Отредактируйте гид в `src/guides/es.mjs`, `en.mjs` и `ru.mjs`
  (разделы и их `id` должны совпадать во всех трёх файлах) и обновите `guidesUpdated`
  в `src/guides/index.mjs` — дата показывается на странице и уходит в sitemap.
- **Добавить гид.** Допишите его `id` в `guideIds` в `src/guides/index.mjs` и добавьте гид
  с этим `id` в каждый из трёх файлов. Страница, пункт в списке гидов, ссылка в подвале и
  запись в sitemap появятся сами.
- **Не меняйте `slug` у опубликованного гида**: это адрес страницы, и поисковик считает новый
  адрес новой страницей. Если менять всё же нужно — настройте в Cloudflare редирект 301 со
  старого адреса на новый.
- В текстах работают только ссылки `[текст](цель)` и `**полужирный**`. Цель — другой гид
  (`guide:free`), страница стипендии (`beca:chevening`), хаб (`hub:completa`), весь список (`becas`), каталог с фильтром (`catalogue?funding=completa`) или адрес `https://…`.
  Неизвестная цель останавливает сборку.

Цифры и даты в гидах сверены с официальными страницами в декабре 2026 года; источники
перечислены внизу каждого гида. Плата за обучение, суммы для визы и дедлайны меняются
каждый год — перепроверяйте гиды вместе с каталогом.

### Что нужно сделать в кабинетах поисковиков

Этого сборка сделать не может: права на сайт подтверждает владелец домена.

1. **Google Search Console.** Добавьте ресурс типа «Доменный ресурс» для `studycompass.cl`,
   Google выдаст TXT-запись — добавьте её в Cloudflare → **DNS** → **Records**.
   После подтверждения откройте «Файлы Sitemap» и отправьте `https://studycompass.cl/sitemap.xml`.
2. **Яндекс Вебмастер.** Добавьте сайт `https://studycompass.cl`, подтвердите права
   мета-тегом (код — в `verification.yandex` в `src/site.mjs`) или TXT-записью в DNS,
   затем добавьте тот же файл Sitemap в разделе «Индексирование».
3. **Bing Webmaster Tools.** Импортируйте сайт из Search Console или подтвердите права
   мета-тегом (`verification.bing`) и отправьте Sitemap. Данные Bing используют и другие
   поисковики и ассистенты.

Коды подтверждения вписываются в `verification` в `src/site.mjs` — только сам код, без тега.
Если права подтверждены через DNS, поля остаются пустыми.

После публикации новых страниц запросите их обход вручную: в Search Console — «Проверка URL» →
«Запросить индексирование», в Яндекс Вебмастере — «Переобход страниц».

### IndexNow: сообщить Bing и Яндексу о новых страницах

IndexNow — способ попросить поисковики обойти страницы сразу, без входа в их кабинеты.
В нём участвуют Bing, Яндекс и ряд других поисковиков; Google не участвует — для него остаются
Sitemap и «Проверка URL» в Search Console.

Ключ задаётся переменной сборки `INDEXNOW_KEY` (8–128 латинских букв, цифр или дефисов) и
в репозитории не хранится. Сборка публикует его в файле `/<ключ>.txt`: по нему поисковик проверяет,
что запрос пришёл от сайта. Без переменной сайт собирается как раньше, IndexNow выключен.

**Включить в Cloudflare** (Worker `studycompass` → **Settings** → **Build**):

1. **Build variables and secrets** → добавить переменную `INDEXNOW_KEY`. Значение — случайная строка
   из 32 латинских букв и цифр, например из генератора паролей без спецсимволов или из команды:

   ```bash
   openssl rand -hex 16
   ```

2. **Deploy command** → `npx wrangler deploy && npm run indexnow`.

Настройки применяются со следующей сборки. После этого каждая публикация сама сообщает
поисковикам адреса всех страниц. Если отправка не удалась, сборка в Cloudflare будет помечена как
неуспешная, хотя сам сайт уже опубликован; причина — в логе сборки, строка начинается с `IndexNow:`.

**Вручную** (нужна та же переменная `INDEXNOW_KEY` в окружении):

- Отправить все страницы — после того как изменения уже опубликованы:

  ```bash
  npm run indexnow
  ```

- Отправить только изменённые страницы:

  ```bash
  npm run indexnow -- /ru/uchitsya-besplatno/ /en/study-abroad-for-free/
  ```

- Посмотреть список без отправки:

  ```bash
  npm run indexnow -- --dry-run
  ```

Ключ — не пароль: он даёт только право просить поисковики обойти страницы этого сайта.
Если он станет известен посторонним, достаточно задать новый и опубликовать сайт заново.

**Чего сборка не решает.** Место в выдаче зависит не только от страниц, но и от ссылок на сайт
с других сайтов, возраста домена и поведения посетителей. Домен `.cl` поисковики относят к Чили:
по испанским запросам из Чили это плюс, а по русским и английским запросам из других стран
сайту придётся конкурировать с крупными порталами без такого преимущества.

## Деплой на Cloudflare (бесплатно)

Названия кнопок приведены так, как они выглядят в панелях на декабрь 2026 года.

### 1. Добавить домен в Cloudflare

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Domains** → **Onboard a domain**.
2. Ввести `studycompass.cl` → **Continue** → выбрать план **Free** → **Continue**.
3. Cloudflare покажет два nameserver-а вида `xxxx.ns.cloudflare.com` — они нужны на шаге 2.

> Если Cloudflare ответит ошибкой 1049 («not a registered domain»): у нового домена в NIC Chile
> ещё нет ни одной DNS-записи, и Cloudflare его «не видит». Обход (не проверен на практике):
> в NIC Chile временно включить бесплатное «Redireccionamiento web», подождать 30–60 минут
> (зона `.cl` публикуется каждые полчаса) и повторить шаг 1.

### 2. Прописать nameserver-ы в NIC Chile

1. [clientes.nic.cl](https://clientes.nic.cl) → **Mis Dominios** → `studycompass.cl`.
2. Раздел **4. Configuración Técnica** → «Tipo de servicio»: **Servidores DNS**.
3. В «Nombre de servidor» вписать первый nameserver Cloudflare, нажать
   **Agregar Servidor de Nombre** и вписать второй.
4. Галочку «Configurar a NIC Chile como servidor secundario» **не** ставить.
5. Внизу — зелёная кнопка **Actualizar datos de dominio**.

Зона `.cl` публикуется в :00 и :30 каждого часа. Когда Cloudflare увидит свои nameserver-ы,
домен получит статус **Active** (придёт письмо; обычно до пары часов, максимум — сутки).

### 3. Опубликовать сайт

1. Cloudflare → **Workers & Pages** → **Create application** → **GitHub** → разрешить доступ
   к репозиторию `studyglobal` и выбрать его.
2. Имя проекта — строго **`studycompass`** (должно совпадать с `name` в `wrangler.jsonc`,
   иначе сборка упадёт).
3. **Build command:** `npm run build`. **Deploy command:** `npx wrangler deploy` (уже стоит по умолчанию).
4. **Save and Deploy**. Через минуту сайт откроется на `studycompass.<ваш-поддомен>.workers.dev`.

Дальше каждый push в основную ветку публикуется автоматически. Ветку можно сменить в
Worker → **Settings** → **Build** → **Branch control**.

### 4. Привязать домен

Когда домен стал **Active**:

1. Worker `studycompass` → **Settings** → **Domains & Routes** → **Add** → **Custom Domain** →
   `studycompass.cl` → **Add Custom Domain**. DNS-запись и сертификат создадутся сами.
   (Если при импорте Cloudflare создал для корня домена запись A/CNAME — сначала удалите её.)
2. `www` → корень: **DNS** → **Records** → добавить `A`, имя `www`, адрес `192.0.2.1`, **Proxied**.
   Затем **Rules** → **Overview** → **Create rule** → **Redirect Rule** → шаблон
   **Redirect from WWW to root** → **Deploy**.
3. **SSL/TLS** → **Edge Certificates** → включить **Always Use HTTPS**.

### 5. Почта `hola@studycompass.cl`

Адрес указан на сайте (блок вопросов и подвал). Чтобы письма приходили на вашу обычную почту:

1. **Compute** → **Email Service** → **Email Routing** → **Onboard Domain** → `studycompass.cl`.
2. **Destination Addresses** → добавить свой адрес и подтвердить его по ссылке из письма.
3. **Routing Rules** → **Create routing rule**: «Email pattern» `hola`, действие
   **Send to an email**, получатель — ваш адрес.

Не хотите почту — поменяйте `email` в `src/site.mjs` или уберите блоки контактов в `src/page.mjs`.

### 6. Аналитика

**Google Analytics 4.** ID тега Google задаётся в `googleTag` в `src/site.mjs`. Подходит и контейнер
Tag Manager (`GTM-XXXXXXX` — тогда тег GA4 и его настройки живут в контейнере), и Measurement ID
веб-потока (`G-XXXXXXXXXX`). Если поле пустое, сайт собирается без аналитики. Что делает `src/analytics.js`:

- подключает тег Google без inline-скриптов, так что CSP остаётся строгим (нужные хосты Google уже разрешены в `src/static/_headers`);
- рекламные функции выключены: Consent Mode с `ad_storage`, `ad_user_data`, `ad_personalization` = `denied`, Google Signals отключены;
- не загружается совсем, если браузер посетителя шлёт Global Privacy Control или Do Not Track;
- кроме стандартных событий шлёт свои: `filter_use` (`filter_name`, `filter_value`), `program_click`
  (`program_id`, `program_country`, `link_domain`) и `show_all_programs`.

Чтобы параметры своих событий появились в отчётах, зарегистрируйте их в GA4:
**Admin** → **Custom definitions** → **Create custom dimension** (область Event) для `filter_name`,
`filter_value`, `program_id`, `program_country`. `program_click` стоит отметить как ключевое событие
(**Admin** → **Events** → звёздочка). В настройках потока в **Enhanced measurement** → **Page views**
снимите галочку «Page changes based on browser history events»: фильтры меняют адрес страницы,
и иначе каждый выбор фильтра считался бы просмотром.

Из-за строгого CSP в контейнере Tag Manager не будут работать теги Custom HTML и режим Preview
(Tag Assistant); проверяйте данные в GA4 → **Reports** → **Realtime**.

В футере при включённой аналитике появляется строка о Google Analytics и cookies (`analyticsNote` в `src/i18n/`).

**Cloudflare Web Analytics** (альтернатива без cookies). **Web Analytics** → **Add a site** → `studycompass.cl`.
Cloudflare выдаст сниппет с токеном; его нужно вставить перед `</body>` в `src/page.mjs`.
Политика безопасности уже разрешает `static.cloudflareinsights.com`.

### Альтернатива: Cloudflare Pages

Вместо шага 3: **Workers & Pages** → **Create application** → ссылка на Pages внизу →
**Import an existing Git repository**. Build command `npm run build`, Build output directory `dist`.
Домен привязывается в проекте → **Custom domains**. Сам Cloudflare для новых сайтов советует Workers.

## Безопасность и приватность

- Нет форм; шрифт — системный. Без `googleTag` в `src/site.mjs` нет и cookies, трекеров и внешних запросов;
  с ним — только Google Analytics 4 без рекламных функций (см. «Аналитика»).
- Строгий Content-Security-Policy без `unsafe-inline` (`src/static/_headers`), HSTS,
  `X-Content-Type-Options`, `frame-ancestors 'none'`.
- Шаблоны экранируют все данные по умолчанию (`src/lib/html.mjs`). В текстах гидов разрешены только
  ссылки и полужирный (`src/lib/rich.mjs`); цель каждой ссылки проверяется при сборке.
- Внешние ссылки — только `https`, с `rel="noopener noreferrer"`.
