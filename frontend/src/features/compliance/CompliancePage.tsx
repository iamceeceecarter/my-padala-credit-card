import { ShieldCheck, ExternalLink } from 'lucide-react';

const sections = [
  {
    title: 'Truth in Lending Act (TILA) — Regulation Z',
    body:  'My Padala Credit Union discloses all credit terms in accordance with 12 CFR Part 1026. This includes Annual Percentage Rate (APR), finance charges, credit limits, billing cycles, minimum payment formulas, and late payment fees. You will receive a Schumer Box with all applicable rates and fees before account opening.',
    link:  'https://www.consumerfinance.gov/compliance/compliance-resources/consumer-cards-resources/',
  },
  {
    title: 'Equal Credit Opportunity Act (ECOA) — Regulation B',
    body:  'We do not discriminate on the basis of race, color, religion, national origin, sex, marital status, age, or any other protected class. All credit decisions are made solely on creditworthiness factors. You have the right to receive a notice of adverse action within 30 days of your application.',
    link:  'https://www.consumerfinance.gov/rules-policy/final-rules/equal-credit-opportunity-act-ecoa/',
  },
  {
    title: 'Fair Credit Reporting Act (FCRA) — 15 U.S.C. § 1681',
    body:  'With your consent, we may access your credit report from one or more consumer reporting agencies (Equifax, Experian, TransUnion). You have the right to obtain a free credit report annually at AnnualCreditReport.com. You may dispute inaccurate information under Section 611.',
    link:  'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/answers/key-terms/#fcra',
  },
  {
    title: 'NCUA Share Insurance — Federal Credit Union Act',
    body:  'Deposits at My Padala Credit Union are federally insured by the National Credit Union Administration (NCUA) up to $250,000 per member, per account ownership category. This coverage is backed by the full faith and credit of the U.S. Government.',
    link:  'https://ncua.gov/regulation-supervision/rules-regulations',
  },
  {
    title: 'Gramm-Leach-Bliley Act (GLBA) — Privacy Notice',
    body:  'We collect personal information to service your account and comply with law. We do not sell your personal information to third parties. You may opt out of information sharing for marketing purposes. A full Privacy Policy is available upon request.',
    link:  'https://www.ftc.gov/business-guidance/privacy-security/gramm-leach-bliley-act',
  },
  {
    title: 'Electronic Fund Transfer Act (EFTA) — Regulation E',
    body:  'Your electronic payments are protected under Regulation E (12 CFR Part 1005). You have rights regarding error resolution within 60 days of a statement. Unauthorized electronic transactions must be reported promptly to limit liability.',
    link:  'https://www.consumerfinance.gov/rules-policy/final-rules/electronic-fund-transfers-regulation-e/',
  },
  {
    title: 'Anti-Money Laundering (AML) / Bank Secrecy Act (BSA)',
    body:  'In compliance with FinCEN requirements (31 CFR 1020), My Padala Credit Union maintains an AML/CFT program. We verify member identity (CIP), monitor transactions for suspicious activity, and file Suspicious Activity Reports (SARs) as required by law.',
    link:  'https://www.fincen.gov/resources/statutes-regulations/bank-secrecy-act',
  },
  {
    title: 'Americans with Disabilities Act (ADA) — Accessibility',
    body:  'This online portal is designed to comply with WCAG 2.1 AA accessibility standards. If you experience accessibility barriers, please contact member services for accommodations.',
    link:  'https://www.ada.gov/',
  },
];

export default function CompliancePage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <ShieldCheck size={28} className="text-brand-500" />
        <div>
          <h2 className="text-2xl font-bold">Federal Disclosures & Compliance</h2>
          <p className="text-gray-500 text-sm">My Padala Credit Union — Member Rights & Regulatory Information</p>
        </div>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
        <strong>NCUA Insured</strong> | Equal Housing Lender | Federally Chartered Credit Union
      </div>
      <div className="space-y-4">
        {sections.map(s => (
          <div key={s.title} className="card">
            <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{s.body}</p>
            <a href={s.link} target="_blank" rel="noreferrer"
              className="flex items-center gap-1 text-brand-500 text-xs mt-3 hover:underline">
              Official Resource <ExternalLink size={12} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
