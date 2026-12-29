import Link from "next/link";
import { ThresholdPlot } from "@/components/threshold-plot";
import { RevealText } from "@/components/reveal-text";
import { SelectedWork, type SelectedProject } from "@/components/selected-work";

const selected: SelectedProject[] = [
  {
    title: "Credit Card Fraud Detection",
    summary:
      "Trained XGBoost and Random Forest classifiers on 100K+ transactions, rebalanced with SMOTE and reduced with PCA.",
    href: "/projects/credit-card-fraud-detection",
    image: "/credit_card.jpg",
    metric: { value: 96.78, decimals: 2, suffix: "%", label: "accuracy, XGBoost" },
  },
  {
    title: "UrbanFlow",
    summary:
      "YOLOv11 vehicle detection deployed on AWS Lambda, S3 and DynamoDB to drive traffic signals from live road use.",
    href: "/projects/urbanflow-traffic-management",
    image: "/traffic.png",
    metric: { value: 94.6, decimals: 1, suffix: "%", label: "mAP@50" },
  },
  {
    title: "Role Radar",
    summary:
      "Searches public LinkedIn and GitHub profiles for people with ten or more years in a field, then ranks them from 0 to 100 by how closely they match.",
    href: "/projects/role-radar",
    image: "/roleradar.png",
    metric: { value: 10, suffix: "+ years", label: "required for every result" },
  },
];

export default function Home() {
  return (
    <>
      <section className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 pt-12 sm:pt-20 pb-20 items-center">
        <div>
          <h1 className="text-[clamp(2.25rem,9vw,4.5rem)] lg:text-[clamp(2.75rem,4.6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.015em]">
            <RevealText text="I build machine-learning models and the apps that put them to use." />
          </h1>
          <p className="mt-7 max-w-[34rem] font-serif text-xl leading-[1.6] text-muted-foreground">
            I'm Tejeswar Naidu S, a B.Tech student in computer science at
            Lovely Professional University, specialising in AI and data
            engineering. My projects cover fraud detection, traffic vision,
            NLP search and full-stack web apps.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link
              href="/projects"
              className="bg-primary text-primary-foreground px-5 py-3 font-medium rounded-sm hover:opacity-90"
            >
              See projects
            </Link>
            <a
              href="/tej-resume.pdf"
              download="TejeswarNaiduResume.pdf"
              className="underline underline-offset-4 decoration-2 decoration-border hover:decoration-primary"
            >
              Download resume
            </a>
            <Link
              href="/contact"
              className="underline underline-offset-4 decoration-2 decoration-border hover:decoration-primary"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div>
          <ThresholdPlot />
          <p className="mt-6 font-serif text-[1.0625rem] leading-[1.6] text-muted-foreground max-w-[34rem]">
            Move the threshold to see the trade-off at the center of my fraud
            detection project: catch more fraud and you flag more honest
            customers too. This plot uses made-up data.
          </p>
        </div>
      </section>

      <section aria-labelledby="selected" className="pt-6">
        <div className="flex items-baseline justify-between border-b border-foreground pb-3">
          <h2 id="selected" className="text-2xl font-semibold tracking-tight">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="text-sm underline underline-offset-4 hover:text-primary"
          >
            All projects
          </Link>
        </div>
        <SelectedWork items={selected} />
      </section>
    </>
  );
}
