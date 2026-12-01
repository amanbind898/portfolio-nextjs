import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import PrismaMark from '@/components/PrismaMark'
import SectionHeading from '@/components/ui/SectionHeading'

const metrics = [
  { value: '60%', label: 'earlier database operations reduction' },
  { value: '36', label: 'models migrated' },
  { value: '3', label: 'integration challenges resolved' },
]

const stack = ['Prisma ORM', 'PostgreSQL', 'Prisma Compute', 'Next.js', 'Agentic AI', 'CI/CD']

export default function Collaboration() {
  return (
    <section id="collaboration" className="section collaboration-section">
      <div className="wrap">
        <SectionHeading
          eyebrow="Technical collaboration"
          title="Sellary × Prisma"
          sub="A production-minded evaluation of AI-assisted infrastructure on a real creator-commerce SaaS."
        />

        <article className="collaboration-card">
          <div className="collaboration-card__grid" aria-hidden="true" />
          <div className="collaboration-card__intro">
            <div className="collaboration-card__brand">
              <PrismaMark />
              <span>Independent collaboration · 2026</span>
            </div>
            <h3>Testing a unified data platform where the edge cases are real.</h3>
            <p>
              I evaluated Prisma&apos;s unified platform with an AI coding agent on Sellary, then
              shared reproducible feedback on migration, configuration, builds, and deployment.
            </p>
            <ul className="collaboration-card__stack" aria-label="Technologies used">
              {stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>

          <div className="collaboration-card__proof">
            <dl className="collaboration-metrics">
              {metrics.map((metric) => (
                <div key={metric.value}>
                  <dd>{metric.value}</dd>
                  <dt>{metric.label}</dt>
                </div>
              ))}
            </dl>
            <blockquote>
              <p>“Your feedback to the team on how we can improve Prisma has been incredibly well received and valuable.”</p>
              <footer>Martin Janse van Rensburg · VP at Prisma</footer>
            </blockquote>
            <p className="collaboration-card__recognition">
              <CheckCircle2 aria-hidden="true" /> Publicly acknowledged and reposted by Prisma
            </p>
            <div className="collaboration-card__actions">
              <Link href="/case-studies/sellary-prisma" className="button button--light">
                Read the case study <ArrowRight aria-hidden="true" />
              </Link>
              <a
                href="https://lnkd.in/p/gmkzc4vU"
                target="_blank"
                rel="noopener noreferrer"
                className="collaboration-source-link"
              >
                View LinkedIn post <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
