import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader, TopBar } from "@/components/SiteHeader";
import { WhatsApp } from "@/components/WhatsApp";

export const metadata: Metadata = { title: "Projects" };

const projects = [
  {
    image: "/images/warehouse-after-led-upgrade.jpg",
    alt: "Warehouse after LED upgrade",
    sector: "Warehousing",
    title: "Warehouse lighting upgrade for a Dubai logistics company",
    summary: "Ageing fluorescent fittings replaced with LED, cutting lighting operating cost by 58%.",
    detail:
      "The warehouse had more than 2,200 fluorescent fittings of 2 x 36W, with lux levels averaging around 70. After the LED upgrade, lux levels rose to 250, lighting operating cost fell by 58% and warehouse working temperature fell by 25%.",
  },
  {
    image: "/images/workshop-after-led-upgrade.jpg",
    alt: "Workshop after LED upgrade",
    sector: "Manufacturing",
    title: "Better light for a Dubai fabrication workshop",
    summary: "400W metal halide lighting replaced with LED high bays, with 63% energy savings.",
    detail:
      "The ageing 400W metal halide lighting gave a lux level of around 100, which affected detail work. LED high bays raised it to 300 lux and provided 63% energy savings.",
  },
];

export default function Page() {
  return (
    <div className="projects-page">
      <TopBar />
      <SiteHeader current="/projects" />
      <section id="projects" className="blog">
        <div className="wrap">
          <div className="blog-head">
            <h1>Projects</h1>
            <p>Lighting upgrades from completed projects.</p>
          </div>
          <div className="blog-grid">
            {projects.map((project) => (
              <article className="post" key={project.title}>
                <div className="post-img">
                  <img src={project.image} alt={project.alt} />
                  <span>{project.sector}</span>
                </div>
                <div className="post-body">
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <details>
                    <summary>View project</summary>
                    <p>{project.detail}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
      <WhatsApp />
    </div>
  );
}
