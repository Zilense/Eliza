This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Run with Docker 
```bash
docker compose up --build

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Marketing Analysis

### Product Overview
InstantExpert AI is a B2B platform that allows companies to instantly create a domain-specific chatbot by feeding it with their own data sources such as PDF files, technical documentation, and company websites.

Our solution transforms raw business information into an intelligent conversational assistant that can answer questions accurately and naturally.

This helps companies improve both:
- external customer support,
- internal communication and knowledge access.

---

### Target Audience
Our main targets are:
- SMEs and startups without dedicated support teams,
- medium and large companies with large internal documentation,
- customer support departments,
- HR and onboarding teams.

---

### Identified Needs
Many companies face:
- slow response times to customer requests,
- repetitive support tasks,
- scattered internal knowledge,
- inefficient onboarding processes.

Employees and customers often waste time searching for answers manually.

---

### Objectives
Our chatbot aims to:
- automate repetitive questions,
- reduce support workload,
- improve response speed,
- centralize company knowledge,
- improve customer and employee satisfaction.

---

### Business Added Value
Our solution provides strong business value:
- reduced support costs,
- better productivity,
- faster onboarding,
- better user experience,
- 24/7 availability.

Instead of manually answering the same questions repeatedly, companies can rely on an always-available expert assistant.

---

### Technical Differentiation
Our chatbot uses a Retrieval-Augmented Generation (RAG) architecture:
- website crawling with domain restrictions,
- PDF document ingestion,
- vector database indexing.

This allows:
- more accurate responses,
- contextual understanding,
- reduced hallucinations.

To ensure scalability and avoid overload:
- website crawling is limited to 500 pages per client,
- only links within the same domain are followed.

This makes the solution both safe and deployable for professional use.

---

### Key Performance Indicators (KPIs)
To measure effectiveness, we track:
- average response time reduction,
- support tickets automated,
- employee time saved,
- customer satisfaction rate,
- chatbot usage rate.

Example:
- reduce support response time by 60%
- automate 40% of FAQ requests
- save 5 to 10 working hours per week per support employee

---

### Estimated ROI
Our expected return on investment:
- reduced staffing needs for repetitive tasks,
- lower support operational costs,
- increased employee efficiency,
- improved customer retention.

Example:
If a company saves 8 hours/week of support work:
- ~32 hours/month saved
- significant labor cost reduction

The chatbot can become profitable in a few months.

---

### Ethical Considerations
To ensure responsible AI use:
- company data remains restricted to client-specific sources,
- scraping is limited to authorized domains only,
- sensitive documents are processed securely,
- transparency is ensured: users know they are interacting with an AI.

To reduce misinformation:
- responses are based on retrieved company data,
- the model avoids unsupported answers whenever possible.
