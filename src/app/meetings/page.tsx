import type { Metadata } from "next";
import Link from "next/link";
import { Panel } from "@/components/panel";
import { Container, Section } from "@/components/container";
import { FaqList } from "@/components/faq";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { meetingsPage } from "@/content/meetings";
import { site } from "@/content/site";
import { faqSchema, graph, personId } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: meetingsPage.metaTitle },
  description: meetingsPage.metaDescription,
  alternates: { canonical: "/meetings/" },
};

export default function Meetings() {
  return (
    <Panel view="home" back="/#home">
      <>
        <JsonLd
          data={graph(
            { "@type": "WebPage", url: `${site.url}/meetings/`, name: meetingsPage.h1, about: { "@id": personId } },
            faqSchema(meetingsPage.faq),
          )}
        />

        <Section className="pt-12">
          <Container className="max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight text-balance @md:text-[44px]">{meetingsPage.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed">{meetingsPage.answer}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`mailto:${site.contacts.email}`} data-goal="contact_email" className="hand-link">Написать на почту</a>
              <a href={site.contacts.telegram} target="_blank" rel="noopener" data-goal="contact_tg" className="hand-link">Написать в Telegram</a>
              <Link href="/contacts/" className="hand-link">Все контакты</Link>
            </div>
          </Container>
        </Section>

        <Section className="border-t bg-card">
          <Container className="max-w-3xl">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">Форматы встреч</h2>
            <div className="grid gap-6 @md:grid-cols-2">
              {meetingsPage.formats.map((f) => (
                <div key={f.title} className="rounded-xl border bg-background/60 p-5">
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 text-[15px] text-muted-foreground">{f.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-muted-foreground">
              На встречах читают и обсуждают{" "}
              <Link href="/books/kuvshinki/" className="underline underline-offset-4">«Кувшинки»</Link>,{" "}
              <Link href="/books/dub-orekh-i-mochalo/" className="underline underline-offset-4">«Дуб, орех и мочало»</Link> и{" "}
              <Link href="/books/tsvetnye-zapakhi-leta/" className="underline underline-offset-4">«Цветные запахи лета и немного фанданго»</Link>.
            </p>
          </Container>
        </Section>

        <Section className="border-t">
          <Container className="max-w-3xl">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">Прошедшие встречи 2024⁠–⁠2026</h2>
            <ul className="divide-y border-y">
              {meetingsPage.past.map((m) => (
                <li key={`${m.date}-${m.place}`} className="grid gap-1 py-4 @md:grid-cols-[10rem_1fr]">
                  <div className="text-sm text-muted-foreground">
                    <p>{m.date}</p>
                    <p>{m.place}</p>
                  </div>
                  <div>
                    <p>{m.text}</p>
                    {m.href && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        <a href={m.href} target="_blank" rel="noopener" className="underline underline-offset-4">
                          {m.source ?? "Источник"}
                        </a>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <h2 className="mt-12 text-2xl font-semibold tracking-tight">Как пригласить автора</h2>
            <p className="mt-3 text-muted-foreground">{meetingsPage.howToInvite}</p>
          </Container>
        </Section>

        <Section className="border-t bg-card">
          <Container className="max-w-3xl">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">Частые вопросы о встречах</h2>
            <FaqList items={meetingsPage.faq} />
            <p className="mt-8 text-muted-foreground">
              Смотрите также:{" "}
              <Link href="/books/" className="underline underline-offset-4">все книги</Link>,{" "}
              <Link href="/about/" className="underline underline-offset-4">об авторе</Link>,{" "}
              <Link href="/translations/" className="underline underline-offset-4">переводы</Link>.
            </p>
          </Container>
        </Section>

        <Cta title="Пригласить Евгению Перлову на встречу" />
      </>
    </Panel>
  );
}
