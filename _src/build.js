// Собирает страницы на трёх языках из template.html: node _src/build.js
// Тексты меняйте здесь, вёрстку — в template.html. Готовые index.html руками не правьте.
const fs = require('fs')
const path = require('path')

const SITE = 'https://taplink.sergeyshipulin.kz/'
const T = {
  ru: {title: 'Сергей Шипулин — контакты', desc: 'Телефон, почта, мессенджеры и соцсети в одном месте.', logo: 'ШИПУЛИН', first: 'Сергей', last: 'Шипулин', name: 'Сергей Шипулин', tracker: 'Бизнес-трекер для малого бизнеса', role: 'Региональный менеджер из Alatau Hub', wa: 'Написать в WhatsApp', tg: 'Написать в Telegram', phone: 'Телефон', mail: 'Почта', g_contacts: 'Контакты', g_chat: 'Мессенджеры', g_social: 'Соцсети', g_web: 'Сайт и код', site: 'Сайт', blog: 'Мой блог', channel: 'Telegram-канал', us: 'Наша история'},
  kk: {title: 'Сергей Шипулин — байланыс', desc: 'Телефон, пошта, мессенджерлер мен әлеуметтік желілер бір жерде.', logo: 'ШИПУЛИН', first: 'Сергей', last: 'Шипулин', name: 'Сергей Шипулин', tracker: 'Шағын бизнеске арналған бизнес-трекер', role: 'Alatau Hub өңірлік менеджері', wa: 'WhatsApp-қа жазу', tg: 'Telegram-ға жазу', phone: 'Телефон', mail: 'Пошта', g_contacts: 'Байланыс', g_chat: 'Мессенджерлер', g_social: 'Әлеуметтік желілер', g_web: 'Сайт және код', site: 'Сайт', blog: 'Менің блогым', channel: 'Telegram-арна', us: 'Біздің тарихымыз'},
  en: {title: 'Sergey Shipulin — contacts', desc: 'Phone, email, messengers and social media in one place.', logo: 'SHIPULIN', first: 'Sergey', last: 'Shipulin', name: 'Sergey Shipulin', tracker: 'Business tracker for small businesses', role: 'Regional Manager at Alatau Hub', wa: 'Message on WhatsApp', tg: 'Message on Telegram', phone: 'Phone', mail: 'Email', g_contacts: 'Contacts', g_chat: 'Messengers', g_social: 'Social media', g_web: 'Website and code', site: 'Website', blog: 'My blog', channel: 'Telegram channel', us: 'Our story'}
}
const LOCALES = { ru: 'ru_RU', kk: 'kk_KZ', en: 'en_US' }

const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8')
const pages = [['ru/', 'ru'], ['kk/', 'kk'], ['en/', 'en']]

for (const [dir, lang] of pages) {
  const values = { ...T[lang], lang, locale: LOCALES[lang], url: SITE + dir }
  const html = template
    .replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!(key in values)) throw new Error(`Нет текста ${key} для ${lang}`)
      return values[key]
    })
    .replace(`<a href="/${lang}/"`, `<a href="/${lang}/" aria-current="page"`)
  const out = path.join(__dirname, '..', dir)
  fs.mkdirSync(out, { recursive: true })
  fs.writeFileSync(path.join(out, 'index.html'), html)
}
// Главная перенаправляет на /ru/ и сохраняет метки из адреса.
// Заголовок и картинка нужны для превью ссылки в мессенджерах.
const ru = T.ru
fs.writeFileSync(path.join(__dirname, '..', 'index.html'), `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>location.replace('/ru/' + location.search + location.hash)</script>
  <noscript><meta http-equiv="refresh" content="0; url=/ru/"></noscript>
  <title>${ru.title}</title>
  <meta name="description" content="${ru.desc}">
  <meta name="theme-color" content="#0b0a0e">
  <link rel="canonical" href="${SITE}ru/">
  <meta property="og:type" content="profile">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:url" content="${SITE}ru/">
  <meta property="og:title" content="${ru.title}">
  <meta property="og:description" content="${ru.desc}">
  <meta property="og:image" content="${SITE}og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <style>html{background:#0b0a0e}a{color:#fff}</style>
</head>
<body>
  <a href="/ru/">${ru.title}</a>
</body>
</html>
`)
// Карта сайта для поисковиков: три языковые версии, дата — день сборки
const day = new Date().toISOString().slice(0, 10)
fs.writeFileSync(path.join(__dirname, '..', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([dir]) => `  <url><loc>${SITE}${dir}</loc><lastmod>${day}</lastmod></url>`).join('\n')}
</urlset>
`)
fs.writeFileSync(path.join(__dirname, '..', 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`)
console.log(`Готово: / → /ru/, ${pages.map(([dir]) => '/' + dir).join(', ')}`)
