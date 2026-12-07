import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Tape } from "@/components/tape";
import { About, Skills } from "@/components/about";
import { Services } from "@/components/services";
import { Experience } from "@/components/experience";
import { Work } from "@/components/work";
import { Process } from "@/components/process";
import { Contact } from "@/components/contact";
import { BackToTop } from "@/components/back-to-top";
import { getNow } from "@/lib/now";

export default async function Home() {
  const now = await getNow();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1600px] overflow-x-clip">
        <Hero />
        <Tape />
        <About now={now} />
        <Services />
        <Skills />
        <Experience now={now} />
        <Work />
        <Process />
      </main>
      <Contact now={now} />
      <BackToTop />
    </>
  );
}
