import ProjectGallery from "@/app/components/project/ProjectGallery";
import ProjectPage, {
  FeatureList,
  ProjectHeading,
} from "@/app/components/project/ProjectPage";
import { createMetadata } from "@/app/seo";

const title = "Finara AI";

export const metadata = createMetadata({
  title,
  description:
    "Case study of Finara AI, a personal finance web app that records transactions from plain sentences and receipt photos, built with Next.js, Supabase, Prisma, and Google Gemini.",
  path: "/project/finara-ai",
});

const repository = "https://github.com/ganggaasaputra/finara-ai";

// Tampilan aplikasi versi 0.3.0, memakai data contoh
const images = [
  {
    src: "/finara-home.jpg",
    title: "Home",
    caption: "Money left this month, daily spending, and bill reminders",
  },
  {
    src: "/finara-record.jpg",
    title: "Transactions",
    caption: "Record with a sentence or a receipt scan, then review the history",
  },
  {
    src: "/finara-insights.jpg",
    title: "Statistics & Accounts",
    caption: "Spending by week and category, and by bank, e-wallet, or card",
  },
  {
    src: "/finara-ask-ai.jpg",
    title: "Ask AI",
    caption: "Questions answered from the user's own records",
  },
  {
    src: "/finara-dark-mode.jpg",
    title: "Dark Mode",
    caption: "Statistics on desktop and Ask AI on mobile",
  },
];

const features = [
  "Transactions, bills, and bill payments recorded from a single sentence, such as \"lunch 25 thousand\".",
  "Receipt scanning that reads the total, date, and category from a photo.",
  "Ask AI, a chat that answers questions about spending, budgets, savings, and bills.",
  "Monthly budgets per category with a daily allowance and early warnings.",
  "Savings, recurring bills, and installments, with email reminders before the due date.",
  "Sign-in with email or Google, a PIN lock, CSV export, and Google Drive backup.",
  "Indonesian and English interface with light and dark mode.",
];

const engineering = [
  "All amounts are calculated by code and database queries. Gemini only interprets sentences, reads receipts, and explains the results.",
  "AI output follows a fixed JSON schema and is validated with Zod before it is saved.",
  "Every query is limited to the signed-in user, and direct table access is closed with Row Level Security.",
  "Requests move to a backup Gemini model when the main one is busy or out of quota.",
];

const details = [
  {
    label: "Version",
    value: (
      <>
        <a
          href={`${repository}/tree/v0.3.0`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-black dark:hover:text-white"
        >
          0.3.0
        </a>{" "}
        (December 2026)
      </>
    ),
  },
  { label: "Type", value: "Personal Finance Web App" },
  { label: "Client", value: "Independent Project" },
  { label: "Role", value: "Software Developer" },
];

export default function FinaraProject() {
  return (
    <ProjectPage
      title={title}
      intro="An AI-powered personal finance web app. Write a sentence or take a photo of a receipt, and Finara AI fills in the amount and category, then helps plan budgets, savings, and bills."
      gallery={
        <ProjectGallery
          images={images}
          note="Screenshots use sample data."
          frameClassName="aspect-[2048/1290] bg-gray-200 dark:bg-gray-800"
        />
      }
      tags={[
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "Supabase",
        "PostgreSQL",
        "Prisma",
        "Google Gemini",
        "Zod",
        "Vercel",
      ]}
      details={details}
      liveUrl="https://finaraai.vercel.app"
      repository={repository}
    >
      <ProjectHeading>Project Overview</ProjectHeading>
      <p>
        Many people stop tracking their money because filling in forms takes too
        much effort. Finara AI shortens that step: the user describes a
        transaction in everyday language, and the app turns it into a structured
        record. The same data then powers budgets, statistics, reminders, and a
        chat that can explain where the money went. Finara AI only records and
        analyzes. It does not connect to bank accounts or move money.
      </p>

      <ProjectHeading>Key Features</ProjectHeading>
      <FeatureList items={features} />

      <ProjectHeading>How It Is Built</ProjectHeading>
      <FeatureList items={engineering} />
    </ProjectPage>
  );
}
