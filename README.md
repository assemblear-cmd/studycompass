# StudyCompass — studycompass.cl

Лендинг о международных стипендиях и грантах, на которые можно подать заявку из Чили.
Статический сайт на испанском (es-CL), без фреймворков и без npm-зависимостей;
хостинг — бесплатный тариф Cloudflare (Workers со статическими файлами).

## Что внутри

| Путь | Назначение |
| --- | --- |
| `src/data/programs.mjs` | Каталог: программы, направления, FAQ. **Основное место для правок контента.** |
| `src/site.mjs` | Название, домен, контактный e-mail, SEO-описание. |
| `src/page.mjs` | HTML-шаблоны страницы и 404. |
| `src/compass.mjs` | SVG-компас и звёздное небо (рисуются при сборке). |
| `src/styles.css`, `src/app.js` | Стили и клиентский скрипт (фильтры, компас, текущий месяц). |
| `src/static/` | Копируется в сборку как есть: шрифты, иконки, `_headers`, `og.jpg`. |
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

## Как добавить или изменить программу

1. Откройте `src/data/programs.mjs` и добавьте объект в массив `programs`
   (поля описаны в начале файла; `months` — месяцы, когда обычно открыт приём заявок).
2. Если страны ещё нет — добавьте её в `destinations` (город и координаты нужны для компаса).
3. Обновите `reviewed` (дата последней проверки) — она показывается на сайте.
4. `npm test && npm run build`.

Сборка упадёт с понятной ошибкой, если в данных чего-то не хватает или ссылка не `https`.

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

Адрес указан на сайте (подвал и блок вопросов). Чтобы письма приходили на вашу обычную почту:

1. **Compute** → **Email Service** → **Email Routing** → **Onboard Domain** → `studycompass.cl`.
2. **Destination Addresses** → добавить свой адрес и подтвердить его по ссылке из письма.
3. **Routing Rules** → **Create routing rule**: «Email pattern» `hola`, действие
   **Send to an email**, получатель — ваш адрес.

Не хотите почту — поменяйте `email` в `src/site.mjs` или уберите блоки контактов.

### 6. Аналитика (по желанию)

**Web Analytics** → **Add a site** → `studycompass.cl`. Cloudflare выдаст сниппет с токеном;
его нужно вставить перед `</body>` в `src/page.mjs`. Политика безопасности (`src/static/_headers`)
уже разрешает `static.cloudflareinsights.com`. Аналитика без cookies, баннер согласия не нужен.

### Альтернатива: Cloudflare Pages

Вместо шага 3: **Workers & Pages** → **Create application** → ссылка на Pages внизу →
**Import an existing Git repository**. Build command `npm run build`, Build output directory `dist`.
Домен привязывается в проекте → **Custom domains**. Сам Cloudflare для новых сайтов советует Workers.

## Безопасность и приватность

- Нет форм, cookies, трекеров и внешних запросов: шрифты лежат локально.
- Строгий Content-Security-Policy без `unsafe-inline` (`src/static/_headers`), HSTS,
  `X-Content-Type-Options`, `frame-ancestors 'none'`.
- Шаблоны экранируют все данные по умолчанию (`src/lib/html.mjs`).
- Внешние ссылки — только `https`, с `rel="noopener noreferrer"`.

## Лицензии

Шрифты Fraunces, Instrument Sans и JetBrains Mono — SIL Open Font License 1.1
(`src/static/fonts/OFL.txt`).
