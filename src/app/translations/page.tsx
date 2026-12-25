import type { Metadata } from "next";
import Link from "next/link";
import { Panel } from "@/components/panel";
import { Container, Section } from "@/components/container";
import { FaqList } from "@/components/faq";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { translationsPage } from "@/content/translations";
import { site } from "@/content/site";
import { faqSchema, graph, personId } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: translationsPage.metaTitle },
  description: translationsPage.metaDescription,
  alternates: { canonical: "/translations/" },
};

export default function Translations() {
  const listSchema = {
    "@type": "ItemList",
    name: "Книги в переводе Евгении Перловой",
    itemListElement: translationsPage.books.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.author ? `${b.author} — «${b.title}»` : b.title,
    })),
  };

  return (
    <Panel view="desk" back="/#home">
      <>
        <JsonLd
          data={graph(
            { "@type": "CollectionPage", url: `${site.url}/translations/`, name: translationsPage.h1, about: { "@id": personId } },
            listSchema,
            faqSchema(translationsPage.faq),
          )}
        />

        <Section className="pt-12">
          <Container className="max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight text-balance @md:text-[44px]">{translationsPage.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed">{translationsPage.answer}</p>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted-foreground">
              {translationsPage.background.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </Container>
        </Section>

        <Section className="border-t bg-card">
          <Container className="max-w-3xl">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">Переведённые детские книги</h2>
            <table className="w-full text-left text-[15px]">
              <tbody className="divide-y border-y">
                {translationsPage.books.map((b) => (
                  <tr key={b.title}>
                    <th scope="row" className="py-3 pr-4 align-top font-semibold">
                      «{b.title}»
                      {b.author && <span className="block text-sm font-normal text-muted-foreground">{b.author}</span>}
                    </th>
                    <td className="py-3 text-muted-foreground">
                      <p>{[b.language, b.publisher && `«${b.publisher}»`, b.year].filter(Boolean).join(" · ")}</p>
                      {b.note && <p className="mt-1 text-sm">{b.note}</p>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="mt-10 text-lg font-semibold">Другие переводы</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
              {translationsPage.otherAuthors.map((item) => <li key={item.slice(0, 24)}>{item}</li>)}
            </ul>
          </Container>
        </Section>

        <Section className="border-t">
          <Container className="max-w-3xl">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">Частые вопросы о переводах</h2>
            <FaqList items={translationsPage.faq} />
            <p className="mt-8 text-muted-foreground">
              Смотрите также собственные{" "}
              <Link href="/books/" className="underline underline-offset-4">книги Евгении Перловой</Link>,{" "}
              <Link href="/about/" className="underline underline-offset-4">биографию и награды</Link>,{" "}
              <Link href="/meetings/" className="underline underline-offset-4">встречи с читателями</Link> и{" "}
              <Link href="/contacts/" className="underline underline-offset-4">контакты</Link>.
            </p>
          </Container>
        </Section>

        <Cta title="Обсудить перевод книги" text="Напишите Евгении Перловой на почту или в Telegram по вопросам художественного перевода детских и подростковых книг." />
      </>
    </Panel>
  );
}
