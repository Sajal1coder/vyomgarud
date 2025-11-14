import Layout from "@/components/layout";
import Hero from "@/components/hero";
import About from "@/components/about";
import Capabilities from "@/components/capabilities";
import Highlights from "@/components/highlights";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <About />
      <Capabilities />
      <Highlights />
      <Contact />
      <Footer />
    </Layout>
  );
}
