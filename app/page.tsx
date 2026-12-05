import Hero from "@/components/hero";
import Tentang from "@/components/tentang";
import Projek from "@/components/projek";
import Kontak from "@/components/kontak";
import Cahaya from "@/components/cahaya";

export default function Home() {
  return (
    <main className="bg-[#080D1B] text-[#F8FAFC]">

      <section
        id="beranda"
        className="
          relative min-h-[80vh] overflow-hidden
          bg-linear-to-br
          from-[#080D1B] via-[#0B2545] to-[#164E63]
          flex items-center p-6
        "
      >
        <Cahaya variant="hero" />
        <Hero />
      </section>


      <section
        id="tentang"
        className="
          relative min-h-[80vh] overflow-hidden
          bg-linear-to-br
          from-[#164E63] via-[#10243D] to-[#080D1B]
          flex items-center p-6 py-20
        "
      >
        <Cahaya variant="about" />
        <Tentang />
      </section>


      <section
        id="projek"
        className="
          relative min-h-[80vh] overflow-hidden
          bg-linear-to-br
          from-[#080D1B] via-[#111C3B] to-[#123B55]
          flex items-center p-6  py-20
        "
      >
        <Cahaya variant="projects" />
        <Projek />
      </section>


      <section
        id="kontak"
        className="
          relative  overflow-hidden
          bg-linear-to-br
          from-[#123B55] via-[#10243D] to-[#080D1B]
          px-6 py-20
        "
      >
        <Cahaya variant="contact" />
        <Kontak />
      </section>
    </main>
  );
}
