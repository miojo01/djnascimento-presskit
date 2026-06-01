import Hero from "@/components/Hero";
import SocialLinks from "@/components/SocialLinks";
import SectionTitle from "@/components/SectionTitle";
import MediaGallery from "@/components/MediaGallery";
import FloatingNav from "@/components/FloatingNav";
import VideoGallery from "@/components/VideoGallery";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    // Adicionado py-4 md:py-8 para o card flutuar e mostrar as bordas arredondadas
    <div className="min-h-screen bg-[#1f1f1f] text-white flex justify-center relative overflow-x-hidden py-4 md:py-8">
      
      <FloatingNav />
      
      {/* O SEGREDO ESTÁ AQUI: rounded-[40px] abraça o site inteiro, cortando o topo da Hero e a base do Footer */}
      <main className="w-full max-w-[680px] bg-[#242424] rounded-[30px] md:rounded-[40px] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative z-10 min-h-screen flex flex-col">
        <Hero />
        
        <div id="social" className="w-full py-32 flex flex-col items-center justify-center relative z-20">
          <SectionTitle title="Connect" />
          <SocialLinks />
        </div>
        
        <div id="musicas" className="w-full pb-32 flex flex-col items-center justify-center relative z-20">
          <SectionTitle title="Tracks and DJ Sets" />
          <MediaGallery />
        </div>

        <div id="videos" className="w-full pb-32 flex flex-col items-center justify-center relative z-20">
          <SectionTitle title="Cinematic Vision" />
          <VideoGallery />
        </div>

        <div id="about" className="w-full pb-16 flex flex-col items-center justify-center relative z-20">
          <SectionTitle title="The Artist" />
          <AboutSection />
        </div>

        <Footer />

      </main>
    </div>
  );
}