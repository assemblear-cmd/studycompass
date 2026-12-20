# StudyCompass — studycompass.cl

Лендинг о международных стипендиях и грантах, на которые можно подать заявку из Чили.
Статический сайт на трёх языках — испанский (`/`), английский (`/en/`) и русский (`/ru/`) — без фреймворков и без npm-зависимостей;
хостинг — бесплатный тариф Cloudflare (Workers со статическими файлами).

## Что внутри

| Путь | Назначение |
| --- | --- |
| `src/data/programs.mjs` | Каталог программ (тексты на испанском), списки уровней, стран, языков обучения. **Основное место для правок контента.** |
| `src/i18n/` | Тексты интерфейса, FAQ и чек-листы на `es`, `en`, `ru`; в `en.mjs` и `ru.mjs` — ещё и переводы программ. |
| `src/site.mjs` | Название, домен, контактный e-mail. |
| `src/page.mjs` | HTML-шаблоны: главная, «Идёт приём заявок» и 404. |
| `src/styles.css`, `src/app.js` | Стили (чёрно-белые, системный шрифт) и клиентский скрипт (фильтры, текущий месяц). |
| `src/analytics.js` | Google Analytics 4; подключается, только если задан `googleTag` в `src/site.mjs`. |
| `src/static/` | Копируется в сборку как есть: иконки, `_headers`, `og.jpg`. |
| `scripts/build.mjs` | Сборка `src/` → `dist/`. |
| `scripts/serve.mjs` | Локальный предпросмотр `dist/`. |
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
- Шаблоны экранируют все данные по умолчанию (`src/lib/html.mjs`).
- Внешние ссылки — только `https`, с `rel="noopener noreferrer"`.
