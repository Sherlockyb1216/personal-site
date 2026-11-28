import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Section from './components/Section.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Section id="about" num="01" title="关于">
          <p className="about-text">
            数学本科，转向大模型应用开发。做过三个端到端项目：医疗问答的 LoRA
            微调与安全拒答、多模态语音交互中台、从零手写的 AI Agent。关注方向：RAG
            的工程化、推理成本、评测。
          </p>
        </Section>
        <Section id="projects" num="02" title="精选项目">
          <Projects />
        </Section>
        <Section id="skills" num="03" title="技能">
          <Skills />
        </Section>
        <Section id="contact" num="04" title="联系">
          <Contact />
        </Section>
      </main>
      <Footer />
    </>
  );
}
