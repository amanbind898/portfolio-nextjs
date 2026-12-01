import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check, GitBranch, Server, Sparkles } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PrismaMark from '@/components/PrismaMark'

export const metadata: Metadata = {
  title: 'Sellary × Prisma — Technical Collaboration | Aman Bind',
  description: 'How Aman Bind evaluated Prisma\'s unified platform through AI-assisted infrastructure deployment on Sellary.',
  alternates: { canonical: '/case-studies/sellary-prisma' },
}

const challenges = [
  {
    number: '01',
    title: 'Prisma 6 vs. Prisma 8 CLI collision',
    body: 'The deploy action selected Sellary\'s local Prisma 6 binary, which had no deploy command. The workflow built with Prisma 6, removed the local CLI shims, then allowed the action to use its bundled Prisma 8 Compute CLI.',
  },
  {
    number: '02',
    title: 'The $prismaConfig marker trap',
    body: 'Prisma 8 Compute expected an internal configuration marker while Prisma 6 rejected the same hybrid setup. A command-aware helper returned Compute configuration only for deploy and dev commands.',
  },
  {
    number: '03',
    title: 'Static builds expected live secrets',
    body: 'Next.js evaluated route modules during the CI build. SKIP_ENV_VALIDATION, lazy SDK initialization, dummy build credentials, and guarded ISR queries kept production secrets outside the runner.',
  },
]

export default function SellaryPrismaCaseStudy() {
  return (
    <>
      <Header />
      <main id="main" className="case-study">
        <section className="case-hero">
          <div className="wrap case-hero__inner">
            <Link href="/#collaboration" className="case-back">
              <ArrowLeft aria-hidden="true" /> Back to portfolio
            </Link>
            <div className="case-hero__brand"><PrismaMark /><span>Independent collaboration · 2026</span></div>
            <h1>Sellary × Prisma:<br /><span>a real-world infrastructure test.</span></h1>
            <p className="case-hero__lead">
              An AI-assisted evaluation of Prisma Postgres and Compute on an existing SaaS—with
              36 models, a 1,400+ line schema, production build constraints, and feedback delivered directly to the team.
            </p>
            <dl className="case-hero__metrics">
              <div><dd>36</dd><dt>models migrated</dt></div>
              <div><dd>138ms</dd><dt>observed container-ready log</dt></div>
              <div><dd>3</dd><dt>integration challenges resolved</dt></div>
            </dl>
          </div>
        </section>

        <section className="case-section">
          <div className="case-layout wrap">
            <div className="case-section__label"><span>Context</span><span>01</span></div>
            <div className="case-prose">
              <h2>From an optimization article to a platform evaluation</h2>
              <p>
                An article explaining how Sellary reduced database operations by 60% opened a
                conversation with Prisma. Martin Janse van Rensburg proposed a follow-up: run
                Sellary on Prisma Postgres and Prisma Compute, let an AI coding agent perform the
                setup, and report honestly on developer experience, latency, pricing, and failures.
              </p>
              <div className="case-callout">
                <Sparkles aria-hidden="true" />
                <p><strong>The objective</strong> was not to build a clean-room demo. It was to migrate a 36-model, 28-enum, 1,400+ line schema and deploy an existing Next.js 16 application without risking customer data or production uptime.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="case-section case-section--soft">
          <div className="case-layout wrap">
            <div className="case-section__label"><span>Architecture</span><span>02</span></div>
            <div className="case-prose">
              <h2>An isolated path from application to managed compute</h2>
              <p>The experiment ran on the <code>experiment/prisma-infrastructure</code> branch with a dedicated Singapore database, isolated credentials, Razorpay test keys, and dummy-scoped CI secrets. Production Supabase credentials never entered the staging environment or GitHub Actions.</p>
              <div className="architecture-map" aria-label="Architecture: Sellary staging connects through Prisma ORM to Prisma Postgres and Prisma Compute">
                <div><GitBranch aria-hidden="true" /><strong>Sellary staging</strong><span>Next.js 16 · isolated branch</span></div>
                <i aria-hidden="true" />
                <div><PrismaMark compact /><strong>Prisma ORM 6.19.1</strong><span>36 models · 28 enums</span></div>
                <i aria-hidden="true" />
                <div><Server aria-hidden="true" /><strong>Postgres + Compute</strong><span>Singapore · Bun container</span></div>
              </div>
              <ul className="case-facts" aria-label="Migration facts">
                <li><strong>Schema parity:</strong> Prisma migrate diff returned “No difference detected.”</li>
                <li><strong>Application impact:</strong> all models, indexes, and relations migrated with zero query rewrites.</li>
                <li><strong>Payment safety:</strong> staging checkout used Razorpay test mode and could not trigger creator payouts.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="case-section">
          <div className="case-layout wrap">
            <div className="case-section__label"><span>Engineering</span><span>03</span></div>
            <div className="case-prose">
              <h2>Three integration challenges became useful feedback</h2>
              <div className="challenge-list">
                {challenges.map((challenge) => (
                  <article key={challenge.number}>
                    <span>{challenge.number}</span>
                    <div><h3>{challenge.title}</h3><p>{challenge.body}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="case-section case-section--ink">
          <div className="case-layout wrap">
            <div className="case-section__label"><span>Outcome</span><span>04</span></div>
            <div className="case-prose">
              <h2>A working deployment, plus the trade-offs behind it</h2>
              <ul className="outcome-list">
                <li><Check aria-hidden="true" /><span><strong>Authentication persisted.</strong> Registration wrote a new user to Prisma Postgres and the Edge middleware verified the session cookie.</span></li>
                <li><Check aria-hidden="true" /><span><strong>Creator flow passed.</strong> A ₹10 test product persisted successfully in the Product table.</span></li>
                <li><Check aria-hidden="true" /><span><strong>Dynamic storefront passed.</strong> The SSR product route loaded live database data through Prisma Compute.</span></li>
                <li><Check aria-hidden="true" /><span><strong>Zero query rewrites.</strong> The existing application queries worked after the platform migration.</span></li>
              </ul>
              <dl className="case-performance">
                <div><dt>Container ready</dt><dd>138ms</dd></div>
                <div><dt>Warm SSR roundtrip</dt><dd>~742ms</dd></div>
                <div><dt>Database write</dt><dd>749ms</dd></div>
              </dl>
              <p className="case-measurement-note">Latency figures are single observed measurements from India to the Singapore staging deployment, not benchmark averages.</p>
              <div className="case-decision">
                <strong>The engineering decision</strong>
                <p>Prisma remained a strong staging option, but production stayed on Supabase and Vercel. For a self-funded product, the existing $0 baseline and unmetered database operations outweighed the convenience of moving production during the evaluation.</p>
              </div>
              <blockquote className="case-quote">
                <p>“Your feedback to the team on how we can improve Prisma has been incredibly well received and valuable.”</p>
                <footer>Martin Janse van Rensburg · VP at Prisma</footer>
              </blockquote>
              <p className="case-recognition">The collaboration was publicly acknowledged by Martin and reposted through Prisma&apos;s official presence.</p>
              <div className="case-source-links">
                <a
                  href="https://dev.to/amanbind898/i-tested-the-entire-prisma-platform-on-my-project-the-good-what-broke-and-the-cloud-bill-4gje"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-source-link"
                >
                  Read the full technical article <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href="https://lnkd.in/p/gmkzc4vU"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-source-link"
                >
                  View the LinkedIn recognition <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="case-closing">
          <div className="wrap">
            <p>Explore the product behind the evaluation.</p>
            <h2>Sellary turns creator knowledge into a storefront.</h2>
            <div className="case-closing__actions">
              <a href="https://sellary.live/" target="_blank" rel="noopener noreferrer" className="button button--primary">Visit Sellary <ArrowUpRight aria-hidden="true" /></a>
              <Link href="/#projects" className="button button--ghost">View more projects</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
