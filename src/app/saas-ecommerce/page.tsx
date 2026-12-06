import {
  ArrowUpRight,
  ShoppingCart,
  Boxes,
  Workflow,
  ShieldCheck,
  Users,
  ChartNoAxesCombined,
  PackageCheck,
  Search,
  Bell,
  LayoutDashboard,
  Settings,
  Check,
} from "lucide-react";
import Link from "next/link";
import InnerPage from "@/components/inner-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom SaaS and E-Commerce Development",
  description:
    "KEITIEM DIGITAL LABS builds custom SaaS platforms, e-commerce solutions, business applications and connected workflows for growing organisations.",
  alternates: {
    canonical: "/saas-ecommerce",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Custom SaaS and E-Commerce Development",
    description:
      "Discover custom web applications, online commerce, business systems and automation solutions from KEITIEM DIGITAL LABS.",
    url: "https://keitiemdigitallabs.com/saas-ecommerce",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Custom SaaS and E-Commerce Development",
    description:
      "Purpose-built software, e-commerce and business systems by KEITIEM DIGITAL LABS.",
  },
};

const solutions = [
  {
    icon: Boxes,
    title: "Custom SaaS platforms",
    text: "Purpose-built web applications that organise work, simplify operations and support new business models.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce solutions",
    text: "Online shopping experiences designed to make product discovery, checkout and management easier.",
  },
  {
    icon: Workflow,
    title: "Business systems & automation",
    text: "Connected workflows, dashboards and integrations that reduce repetitive work.",
  },
  {
    icon: ShieldCheck,
    title: "Scalable application foundations",
    text: "Secure, maintainable architecture designed with future growth and operational needs in mind.",
  },
];

function CrmPreview() {
  return (
    <div className="saas-window crm-window">
      <div className="mock-toolbar">
        <div className="mock-brand">
          <span className="mock-brand-icon"><Users size={13} /></span>
          <span>orbit<span className="mock-brand-light">crm</span></span>
        </div>
        <div className="mock-toolbar-right">
          <Search size={13} />
          <Bell size={13} />
          <span className="mock-avatar">AM</span>
        </div>
      </div>
      <div className="mock-body">
        <aside className="mock-sidebar">
          <span className="mock-side-active"><LayoutDashboard size={13} /> Overview</span>
          <span><Users size={13} /> Contacts</span>
          <span><Workflow size={13} /> Pipeline</span>
          <span><Settings size={13} /> Settings</span>
        </aside>
        <div className="mock-content">
          <div className="mock-heading">
            <div><strong>Good morning, Alex</strong><small>Here&apos;s your sales overview</small></div>
            <span className="mock-date">This month</span>
          </div>
          <div className="mock-stats">
            <div><small>Total contacts</small><strong>2,840</strong><em>+12.8%</em></div>
            <div><small>Active deals</small><strong>184</strong><em>+8.2%</em></div>
          </div>
          <div className="mock-panel">
            <div className="mock-panel-title"><strong>Recent contacts</strong><small>View all</small></div>
            <div className="mock-person"><span className="mock-person-avatar avatar-blue">JD</span><span><b>Jordan Davis</b><small>Enterprise account</small></span><i>Qualified</i></div>
            <div className="mock-person"><span className="mock-person-avatar avatar-violet">SK</span><span><b>Sarah Kim</b><small>New opportunity</small></span><i>In progress</i></div>
            <div className="mock-person"><span className="mock-person-avatar avatar-mint">ML</span><span><b>Michael Lee</b><small>Business account</small></span><i>Contacted</i></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsPreview() {
  return (
    <div className="saas-window analytics-window">
      <div className="mock-toolbar">
        <div className="mock-brand">
          <span className="mock-brand-icon analytics-icon"><ChartNoAxesCombined size={14} /></span>
          <span>insight<span className="mock-brand-light">flow</span></span>
        </div>
        <div className="mock-toolbar-right">
          <span className="mock-date">Last 30 days</span>
          <span className="mock-avatar analytics-avatar">JD</span>
        </div>
      </div>
      <div className="mock-content analytics-content">
        <div className="mock-heading">
          <div><strong>Performance overview</strong><small>Track your business at a glance</small></div>
        </div>
        <div className="analytics-stats">
          <div><small>Total revenue</small><strong>$48,290</strong><em>↗ 14.6%</em></div>
          <div><small>Conversions</small><strong>3,842</strong><em>↗ 9.3%</em></div>
          <div><small>Visitors</small><strong>24.6k</strong><em>↗ 6.8%</em></div>
        </div>
        <div className="mock-panel chart-panel">
          <div className="mock-panel-title"><strong>Revenue analytics</strong><small>Monthly overview</small></div>
          <div className="chart-area">
            <div className="chart-y-labels"><span>50k</span><span>35k</span><span>20k</span><span>5k</span></div>
            <div className="chart-plot">
              <div className="chart-grid-lines"><i /><i /><i /><i /></div>
              <svg viewBox="0 0 440 130" preserveAspectRatio="none" aria-label="Illustrative revenue trend">
                <defs>
                  <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#245BDB" stopOpacity=".22" />
                    <stop offset="100%" stopColor="#245BDB" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 105 C35 95 42 76 78 83 S130 96 155 65 S205 74 235 48 S290 61 320 35 S380 47 440 8 L440 130 L0 130 Z" fill="url(#revenueFill)" />
                <path d="M0 105 C35 95 42 76 78 83 S130 96 155 65 S205 74 235 48 S290 61 320 35 S380 47 440 8" fill="none" stroke="#3974E8" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <div className="chart-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>
        </div>
      </div>
    </div>
  );
}

function InventoryPreview() {
  return (
    <div className="saas-window inventory-window">
      <div className="mock-toolbar">
        <div className="mock-brand">
          <span className="mock-brand-icon inventory-icon"><PackageCheck size={14} /></span>
          <span>stock<span className="mock-brand-light">wise</span></span>
        </div>
        <div className="mock-toolbar-right">
          <Search size={13} />
          <Bell size={13} />
          <span className="mock-avatar inventory-avatar">JM</span>
        </div>
      </div>
      <div className="mock-content inventory-content">
        <div className="mock-heading">
          <div><strong>Inventory overview</strong><small>Manage products and orders</small></div>
          <span className="mock-add-button">+ Add product</span>
        </div>
        <div className="inventory-stats">
          <div><small>Total products</small><strong>1,284</strong></div>
          <div><small>Low stock</small><strong className="stock-warning">18</strong></div>
          <div><small>Orders today</small><strong>126</strong></div>
        </div>
        <div className="mock-panel inventory-table">
          <div className="mock-panel-title"><strong>Recent products</strong><small>View inventory</small></div>
          <div className="inventory-row inventory-header"><span>PRODUCT</span><span>STOCK</span><span>STATUS</span></div>
          <div className="inventory-row"><span><i className="product-swatch swatch-blue" />Wireless headset</span><b>248</b><em className="stock-good">In stock</em></div>
          <div className="inventory-row"><span><i className="product-swatch swatch-violet" />Smart watch</span><b>86</b><em className="stock-good">In stock</em></div>
          <div className="inventory-row"><span><i className="product-swatch swatch-mint" />Travel backpack</span><b>12</b><em className="stock-low">Low stock</em></div>
          <div className="inventory-row"><span><i className="product-swatch swatch-orange" />Desk lamp</span><b>164</b><em className="stock-good">In stock</em></div>
        </div>
      </div>
    </div>
  );
}

function HeroLaptop() {
  return (
    <div className="saas-hero-laptop" aria-label="Illustrative SaaS dashboard displayed on a laptop">
      <div className="saas-laptop-screen">
        <div className="saas-laptop-camera" />
        <div className="saas-laptop-display">
          <CrmPreview />
        </div>
      </div>
      <div className="saas-laptop-base">
        <span />
      </div>
    </div>
  );
}
const concepts = [
  {
    number: "01",
    category: "CUSTOMER RELATIONSHIP MANAGEMENT",
    name: "Orbit CRM",
    description: "A central workspace for customer relationships, sales pipelines and team activity.",
    tags: ["CRM", "Sales management"],
    preview: CrmPreview,
  },
  {
    number: "02",
    category: "BUSINESS INTELLIGENCE & ANALYTICS",
    name: "InsightFlow",
    description: "A business intelligence concept that turns operational data into useful insights.",
    tags: ["Analytics", "Reporting"],
    preview: AnalyticsPreview,
  },
  {
    number: "03",
    category: "INVENTORY & COMMERCE MANAGEMENT",
    name: "StockWise",
    description: "An inventory and order management workspace for growing retail businesses.",
    tags: ["Inventory", "E-commerce"],
    preview: InventoryPreview,
  },
];

function SolutionCardVisual({ index }: { index: number }) {
  return (
    <div className={`saas-card-visual saas-card-visual-${index + 1}`} aria-hidden="true">
      {index === 0 && (
        <div className="solution-dashboard">
          <div className="solution-dashboard-top">
            <span className="solution-mini-logo"><LayoutDashboard size={13} /></span>
            <span className="solution-mini-search"><Search size={11} /> Search workspace</span>
            <span className="solution-mini-avatar"><Users size={12} /></span>
          </div>
          <div className="solution-dashboard-body">
            <div className="solution-dashboard-sidebar">
              <i /><i /><i /><i />
            </div>
            <div className="solution-dashboard-content">
              <div className="solution-dashboard-heading">
                <span /><span />
              </div>
              <div className="solution-dashboard-stats">
                <div><small>Revenue</small><strong>$24.8k</strong><b /></div>
                <div><small>Growth</small><strong>+18.6%</strong><b /></div>
              </div>
              <div className="solution-dashboard-chart">
                <span /><span /><span /><span /><span /><span /><span />
              </div>
            </div>
          </div>
        </div>
      )}

      {index === 1 && (
        <div className="solution-storefront">
          <div className="solution-store-top">
            <span className="solution-store-brand">FORME.</span>
            <span>New arrivals&nbsp;&nbsp; Collections</span>
            <ShoppingCart size={15} />
          </div>
          <div className="solution-store-content">
            <div className="solution-store-copy">
              <small>THE NEW COLLECTION</small>
              <strong>Made for<br />everyday living.</strong>
              <span>EXPLORE COLLECTION <span>↗</span></span>
            </div>
            <div className="solution-products">
              <div className="solution-product solution-product-one"><span /></div>
              <div className="solution-product solution-product-two"><span /></div>
              <div className="solution-product solution-product-three"><span /></div>
            </div>
          </div>
        </div>
      )}

      {index === 2 && (
        <div className="solution-workflow">
          <div className="solution-workflow-label"><Workflow size={13} /> AUTOMATED WORKFLOW <span>● ACTIVE</span></div>
          <div className="solution-flow-line">
            <div className="solution-flow-node"><ShoppingCart size={17} /><small>New order</small></div>
            <span className="solution-flow-connector">→</span>
            <div className="solution-flow-node solution-flow-node-accent"><Workflow size={17} /><small>Process</small></div>
            <span className="solution-flow-connector">→</span>
            <div className="solution-flow-node solution-flow-node-success"><Check size={17} /><small>Complete</small></div>
          </div>
          <div className="solution-workflow-footer">
            <span><span /> Order received</span>
            <span><span /> Inventory updated</span>
            <span><span /> Customer notified</span>
          </div>
        </div>
      )}

      {index === 3 && (
        <div className="solution-infrastructure">
          <div className="solution-infra-top"><span>CONNECTED INFRASTRUCTURE</span><span><i /> ALL SYSTEMS NORMAL</span></div>
          <div className="solution-infra-network">
            <div className="solution-infra-node solution-infra-cloud"><Boxes size={22} /><small>Cloud platform</small></div>
            <div className="solution-infra-links"><i /><i /><i /></div>
            <div className="solution-infra-services">
              <div><ShieldCheck size={15} /><small>Security</small></div>
              <div><ChartNoAxesCombined size={15} /><small>Data</small></div>
              <div><Settings size={15} /><small>Services</small></div>
            </div>
          </div>
          <div className="solution-infra-footer"><span>SCALABLE BY DESIGN</span><span>99.9% <small>reliability target</small></span></div>
        </div>
      )}
    </div>
  );
}
export default function SaasEcommercePage() {
  return (
    <InnerPage
      eyebrow="02 / SAAS & E-COMMERCE"
      title={<>Smarter systems for <span className="gradient-text">ambitious businesses.</span></>}
      description="We create digital products and connected business systems that help organisations serve customers, manage operations and grow."
      heroVisual={<HeroLaptop />}
    >
      <div className="saas-page">
        <section className="inner-section section-shell saas-solutions">
          <div className="inner-section-heading">
            <span className="eyebrow">DIGITAL SOLUTIONS</span>
            <h2>Technology that solves<br /><span className="saas-gradient">real problems.</span></h2>
            <p className="saas-section-intro">From the first idea to a fully connected digital operation, we build around the way your business works.</p>
          </div>
          <div className="offering-grid saas-offering-grid">
            {solutions.map(({ icon: Icon, title, text }, index) => (
              <article className="offering-card saas-offering-card" key={title}>
                <SolutionCardVisual index={index} />
                <span className="offering-number">0{index + 1}</span>
                <span className="saas-solution-icon"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="saas-showcase">
          <div className="section-shell">
            <div className="saas-showcase-heading">
              <div>
                <span className="eyebrow">ILLUSTRATIVE PRODUCT CONCEPTS</span>
                <h2>Imagine what your<br /><span className="saas-gradient">business could run on.</span></h2>
              </div>
              <p>Every business has different needs. These fictional interface concepts offer a glimpse of the kinds of digital tools we can design and develop around your operations.</p>
            </div>

            <div className="saas-concept-grid">
              {concepts.map(({ number, category, name, description, tags, preview: Preview }) => (
                <article className="saas-concept-card" key={number}>
                  <div className="saas-concept-topline">
                    <span>CONCEPT {number}</span>
                    <span className="saas-concept-label">Illustrative UI</span>
                  </div>
                  <div className="saas-preview-stage">
                    <Preview />
                  </div>
                  <div className="saas-concept-info">
                    <span className="saas-concept-category">{category}</span>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <div className="saas-tags">
                      {tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="saas-disclaimer">These are fictional demonstration concepts, not live products or client projects.</p>
          </div>
        </section>

        <section className="inner-band saas-purpose-band">
          <div className="section-shell split-content">
            <div>
              <span className="eyebrow">BUILT AROUND YOUR BUSINESS</span>
              <h2>Not technology for its own sake. <span className="saas-gradient">Solutions with purpose.</span></h2>
            </div>
            <div>
              <p className="large-copy">Every project starts with understanding the challenge. We shape the right features, user experience and technical approach around the people who will use the solution.</p>
              <ul className="saas-benefit-list">
                <li><Check size={16} /> Designed around your workflows</li>
                <li><Check size={16} /> Built to connect your operations</li>
                <li><Check size={16} /> Planned for maintainability and growth</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="inner-section section-shell compact-section saas-final-section">
          <span className="eyebrow">HAVE A PRODUCT IDEA?</span>
          <h2>Let&apos;s turn your idea into a working solution.</h2>
          <p>Tell us what you want to improve, automate or bring to market.</p>
          <Link href="/contact" className="saas-text-link">Discuss your project <ArrowUpRight size={17} /></Link>
        </section>
      </div>
    </InnerPage>
  );
}
