import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./ArrowIcon";
import { BrochureGate } from "./BrochureGate";
import type { FeaturedProject } from "./siteData";

export function InternationalCollection({ projects }: { projects: readonly FeaturedProject[] }) {
  return (
    <section className="fp-global-collection">
      <div className="shell fp-global-head">
        <div><span>FourPoints × BNW Developments</span><h2>Curated launches<br />in the UAE.</h2></div>
        <div><p>Four distinctive addresses across Dubai and Ras Al Khaimah, presented with the details that matter before you enquire.</p><Link href="/projects">View all featured projects <ArrowIcon /></Link></div>
      </div>
      <div className="fp-global-grid shell" id="brochures">
        {projects.map((project) => (
          <article className="fp-global-card" key={project.slug}>
            <Link href={`/projects/${project.slug}`} className={`fp-global-card-media ${project.imageFit === "contain" ? "image-contain" : ""}`} aria-label={`View ${project.name}`}>
              <Image src={project.image} alt={project.name} fill sizes="(max-width: 767px) 100vw, 50vw" />
              <span className="fp-global-card-number">Featured project</span>
            </Link>
            <div className="fp-global-card-body">
              <div className="fp-global-card-tags"><span>{project.kind}</span><span>{project.brand || project.partner || "BNW Developments"}</span></div>
              <h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3>
              <p className="fp-global-card-location">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6-5.6 6-11a6 6 0 1 0-12 0c0 5.4 6 11 6 11Z" /><circle cx="12" cy="10" r="2" /></svg>
                {project.area}
              </p>
              <p className="fp-global-card-description">{project.description}</p>
              <dl className="fp-global-card-facts">
                <div><dt>Starting price</dt><dd>{project.price}</dd></div>
                <div><dt>Completion</dt><dd>{project.completion}</dd></div>
                <div><dt>Collection</dt><dd>{project.residences}</dd></div>
              </dl>
              <div className="fp-global-card-actions">
                <Link href={`/projects/${project.slug}`} className="fp-global-card-cta">Explore project <ArrowIcon /></Link>
                <BrochureGate pdfUrl={project.brochure} projectName={project.name} className="fp-global-card-brochure" label="Download brochure" />
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="fp-global-destination"><Image src="/media/backgrounds/wynn.jpg" alt="Al Marjan Island waterfront destination" fill sizes="100vw" /><div className="shell"><span>Destination intelligence</span><h2>Global opportunity.<br />Guided locally.</h2><p>Project information from BNW, evaluated and presented through FourPoints.</p></div></div>
    </section>
  );
}
