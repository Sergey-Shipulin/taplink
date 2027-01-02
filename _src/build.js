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
// Главная и /ru/ одинаковые, поэтому для поисковиков основной адрес у них один: главная.
const pages = [['', 'ru'], ['ru/', 'ru'], ['kk/', 'kk'], ['en/', 'en']]

for (const [dir, lang] of pages) {
  const values = { ...T[lang], lang, locale: LOCALES[lang], url: SITE + (lang === 'ru' ? '' : dir) }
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
console.log(`Готово: ${pages.map(([dir]) => '/' + dir).join(', ')}`)
