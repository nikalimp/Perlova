import type { Metadata } from "next";
import Link from "next/link";
import { Panel } from "@/components/panel";
import { site } from "@/content/site";
import { about } from "@/content/about";
import { Container, Section } from "@/components/container";
import { FaqList } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, graph, personId } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Связаться с Евгенией Перловой: встречи, издание, переводы" },
  description:
    "Как связаться с писателем Евгенией Перловой: почта и Telegram для приглашений на встречи в школах и библиотеках, вопросов об издании книг и переводах.",
  alternates: { canonical: "/contacts/" },
};

const contactsFaq = [
  {
    q: "Как пригласить Евгению Перлову на встречу в школу или библиотеку?",
    a: "Напишите на ifigenia@list.ru или в Telegram @evgeniaperolva. Укажите город, площадку, возраст читателей и желаемые даты. Форматы и прошедшие встречи собраны на странице «Встречи с читателями».",
  },
  {
    q: "Можно ли купить книги напрямую у автора?",
    a: "Автор не продаёт книги на сайте. Ссылки на интернет-магазины (Лабиринт, Литрес, Читай-город, Яндекс Книги, Строки, Букашки, Многокниг) указаны на странице каждой книги в разделе «Книги».",
  },
  {
    q: "По каким вопросам о переводах можно обращаться?",
    a: "Евгения Перлова переводит детские и подростковые книги, а также устные и письменные тексты с английского, немецкого и французского языков. Список переведённых изданий есть на странице «Переводы».",
  },
];

export default function Contacts() {
  const c = site.contacts;
  const rows = [
    { label: "Почта", value: c.email, href: `mailto:${c.email}`, goal: "contact_email" },
    { label: "Telegram", value: "@evgeniaperolva", href: c.telegram, goal: "contact_tg" },
    { label: "Telegram-канал", value: "@perlovaevgenia — новости и встречи", href: c.channel, goal: "contact_channel" },
    { label: "Город", value: c.city },
  ];
  return (
    <Panel view="home" back="/#home">
    <>
      <JsonLd data={graph({ "@type": "ContactPage", url: `${site.url}/contacts/`, about: { "@id": personId } }, faqSchema(contactsFaq))} />
      <Section className="pt-12">
        <Container className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight text-balance @md:text-[44px]">Связаться с Евгенией Перловой</h1>
          <p className="mt-5 text-lg leading-relaxed">
            Пишите на {c.email} или в Telegram @evgeniaperolva — по приглашениям на встречи, вопросам издания книг и переводов. Новости о книгах и встречах — в Telegram-канале @perlovaevgenia.
          </p>
          <dl className="mt-8 divide-y border-y">
            {rows.map((r) => (
              <div key={r.label} className="grid gap-1 py-4 @md:grid-cols-[10rem_1fr]">
                <dt className="text-muted-foreground">{r.label}</dt>
                <dd>{r.href ? <a href={r.href} className="underline underline-offset-4" data-goal={r.goal} {...(r.href.startsWith("http") && { target: "_blank", rel: "noopener" })}>{r.value}</a> : r.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${c.email}`} data-goal="contact_email" className="hand-link">Написать на почту</a>
            <a href={c.telegram} target="_blank" rel="noopener" data-goal="contact_tg" className="hand-link">Написать в Telegram</a>
          </div>
          <h2 className="mt-14 text-2xl font-semibold tracking-tight">О чём можно написать</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li><b className="font-semibold">Встреча с читателями.</b> {about.invite} Подробности и форматы — на странице <Link href="/meetings/" className="underline underline-offset-4">«Встречи с читателями»</Link>.</li>
            <li><b className="font-semibold">Издание и рукописи.</b> Вопросы издательств о книгах, переизданиях и новых рукописях.</li>
            <li><b className="font-semibold">Переводы.</b> Евгения Перлова переводит детские книги с английского, немецкого и французского. Список работ — на странице <Link href="/translations/" className="underline underline-offset-4">«Переводы»</Link>.</li>
            <li><b className="font-semibold">Фестивали и конкурсы.</b> Приглашения на литературные фестивали, в жюри и на семинары.</li>
          </ul>
          <p className="mt-6 text-muted-foreground">
            Если вы хотите купить книгу, ссылки на магазины есть на странице каждой книги в разделе <Link href="/books/" className="underline underline-offset-4">«Книги»</Link>. Подробнее о биографии и наградах — на странице <Link href="/about/" className="underline underline-offset-4">«Об авторе»</Link>. Автор не продаёт книги сам и не собирает на сайте персональные данные: на сайте нет форм.
          </p>

          <h2 className="mt-14 text-2xl font-semibold tracking-tight">Профили автора на площадках</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener" className="underline underline-offset-4">{s.label}</a>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 mb-6 text-2xl font-semibold tracking-tight">Частые вопросы</h2>
          <FaqList items={contactsFaq} />
        </Container>
      </Section>
    </>
    </Panel>
  );
}
