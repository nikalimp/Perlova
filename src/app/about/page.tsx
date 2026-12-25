import type { Metadata } from "next";
import Link from "next/link";
import { Panel } from "@/components/panel";
import { about, aboutVoice } from "@/content/about";
import { books } from "@/content/books";
import { site } from "@/content/site";
import { Container, Section } from "@/components/container";
import { BookCard } from "@/components/book-parts";
import { Cta } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { graph, personId } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: about.metaTitle },
  description: about.metaDescription,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <Panel view="desk" back="/#home">
    <>
      <JsonLd data={graph({ "@type": "ProfilePage", url: `${site.url}/about/`, mainEntity: { "@id": personId } })} />
      <Section className="pt-12">
        <Container className="grid gap-10 @2xl:grid-cols-[minmax(0,1fr)_220px]">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-balance @md:text-[44px]">{about.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed">{about.answer}</p>
            <p className="mt-4 font-serif text-[18px] italic text-muted-foreground">«{aboutVoice.self.text}» — {aboutVoice.self.source}</p>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed">{about.bio.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
            <figure className="mt-8 border-l-2 border-accent pl-4">
              <blockquote className="font-serif text-[20px] italic leading-relaxed">«{aboutVoice.quote.text}»</blockquote>
              <figcaption className="mt-1 text-sm text-muted-foreground">{aboutVoice.quote.source}</figcaption>
            </figure>
          </div>
          {/* Фото автора на сайте нет (decisions.md). Иллюстрация «стол автора» в палитре мира, без человека (рекомендация Д5) */}
          <div className="order-first @2xl:order-none">
            <img src="/brand/desk.svg" alt="Иллюстрация: стол автора — книги, кувшинка, тетрадь и перо" width={220} height={260} className="mx-auto w-48 @2xl:w-full" />
          </div>
        </Container>
      </Section>

      <Section className="border-t bg-card">
        <Container className="max-w-3xl">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">Награды и премии</h2>
          <table className="w-full text-left text-[15px]">
            <tbody className="divide-y border-y">
              {about.awards.map((a) => (
                <tr key={a.text}><th scope="row" className="w-20 py-3 pr-4 align-top font-medium tabular-nums">{a.year}</th><td className="py-3">{a.text}</td></tr>
              ))}
            </tbody>
          </table>
        </Container>
      </Section>

      <Section className="border-t">
        <Container>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">Книги</h2>
          <div className="grid grid-cols-2 gap-6 @md:grid-cols-3 @3xl:grid-cols-6">{books.map((b) => <BookCard key={b.slug} b={b} />)}</div>
          <h3 className="mt-10 text-lg font-semibold">Другие книги и публикации</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">{about.otherBooks.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3 className="mt-8 text-lg font-semibold">Переводы</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">{about.translations.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="mt-4 text-[15px]"><Link href="/translations/" className="underline underline-offset-4">Все переводы Евгении Перловой →</Link></p>
          <h3 className="mt-8 text-lg font-semibold">Профили на площадках</h3>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {site.socials.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener" className="underline underline-offset-4">{s.label}</a></li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="border-t bg-card">
        <Container className="max-w-3xl">
          <h2 className="mb-3 text-2xl font-semibold tracking-tight">Встречи с читателями</h2>
          <p className="mb-6 text-muted-foreground">{about.invite}</p>
          <ul className="divide-y border-y">
            {about.meetings.map((m) => (
              <li key={m.text} className="grid gap-1 py-3 @md:grid-cols-[9rem_1fr]"><span className="text-sm text-muted-foreground">{m.date}</span><span>{m.text}</span></li>
            ))}
          </ul>
          <p className="mt-5 text-[15px]"><Link href="/meetings/" className="underline underline-offset-4">Форматы встреч и как пригласить автора →</Link></p>
        </Container>
      </Section>
      <Cta title="Пригласить Евгению Перлову на встречу" />
    </>
    </Panel>
  );
}
