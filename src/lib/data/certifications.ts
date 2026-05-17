import type { Certification } from "@/types";

/** Sourced from LinkedIn: https://www.linkedin.com/in/yan-naing-htwe-a6a829228/details/certifications/ */
const linkedInCertificationsUrl =
  "https://www.linkedin.com/in/yan-naing-htwe-a6a829228/details/certifications/";

const linkedInCertifications: Certification[] = [
  {
    id: "aws-scholars-partyrock",
    name: "AWS Scholars Program Project Badge: Analyze Data using AI with PartyRock",
    issuer: "Udacity",
    status: "earned",
    issuedDate: "2026-05-01",
    issuedLabel: "May 2026",
    badge: "AWS AI",
    credentialUrl: linkedInCertificationsUrl,
  },
  {
    id: "aws-ai-practitioner-challenge",
    name: "AWS AI Practitioner Challenge",
    issuer: "Udacity",
    status: "earned",
    issuedDate: "2026-05-01",
    issuedLabel: "May 2026",
    badge: "AWS AI",
    credentialUrl: linkedInCertificationsUrl,
  },
  {
    id: "aws-scholars-productivity",
    name: "AWS Scholars Program Project Badge: Build Your First AI Productivity App",
    issuer: "Udacity",
    status: "earned",
    issuedDate: "2026-05-01",
    issuedLabel: "May 2026",
    badge: "AWS AI",
    credentialUrl: linkedInCertificationsUrl,
  },
  {
    id: "aws-da",
    name: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services (AWS)",
    status: "earned",
    issuedDate: "2026-05-01",
    issuedLabel: "May 2026",
    expiresLabel: "May 2029",
    badge: "AWS",
    credentialUrl:
      "https://credly.com/badges/0f474ace-fa0a-4a3c-9c98-446580c74c78/linked_in_profile",
  },
  {
    id: "docker-k8s-udemy",
    name: "Docker and Kubernetes: The Complete Guide",
    issuer: "Udemy",
    status: "earned",
    issuedDate: "2026-02-01",
    issuedLabel: "Feb 2026",
    badge: "K8s",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-9f13258d-ebf5-4508-b324-57bb13ff99a0/",
  },
  {
    id: "aws-cp",
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    status: "earned",
    issuedDate: "2025-11-01",
    issuedLabel: "Nov 2025",
    expiresLabel: "Nov 2028",
    badge: "AWS",
    credentialUrl:
      "https://credly.com/badges/4b97d0da-27c6-4207-a801-8e5e13906417/linked_in_profile",
  },
  {
    id: "postman-api",
    name: "API Beginner Learning Path — Completion Certificate",
    issuer: "Postman",
    status: "earned",
    issuedDate: "2025-06-01",
    issuedLabel: "Jun 2025",
    badge: "API",
    credentialUrl: "https://verify.skilljar.com/c/3tgknmgv9vhv",
  },
  {
    id: "blockchain-cce",
    name: "Certified Cryptocurrency Expert",
    issuer: "Blockchain Council",
    status: "earned",
    issuedDate: "2025-06-01",
    issuedLabel: "Jun 2025",
    badge: "Web3",
    credentialUrl:
      "https://certificates.blockchain-council.org/4357b603-aa60-4bcb-9384-a625b25442df",
  },
  {
    id: "oracle-sql",
    name: "Oracle Database SQL Certified Associate",
    issuer: "Oracle",
    status: "earned",
    issuedDate: "2025-06-01",
    issuedLabel: "Jun 2025",
    badge: "SQL",
    credentialUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=8921E1FE827A4BBAF9688A19277237A34AA281917FE9ABAAA95F5851A8280B00",
  },
  {
    id: "spring-pro",
    name: "Spring Professional Developer",
    issuer: "VMware",
    status: "earned",
    issuedDate: "2024-11-01",
    issuedLabel: "Nov 2024",
    badge: "Spring",
    credentialUrl:
      "https://cp.certmetrics.com/vmware/en/public/verify/credential/f8395e14b0e14f689808dc1c46b51d09",
  },
  {
    id: "ocp-java",
    name: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle",
    status: "earned",
    issuedDate: "2024-02-01",
    issuedLabel: "Feb 2024",
    badge: "Java",
    credentialUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=D7B2B7934E5ED1204D5A0A596EFCC82909A3B32E1D1BC3AE639B566D11C1A610",
  },
  {
    id: "jlpt-n2",
    name: "JLPT N2",
    issuer: "JLPT — Japanese Language Proficiency Test",
    status: "earned",
    issuedDate: "2023-08-01",
    issuedLabel: "Aug 2023",
    badge: "Japanese",
    credentialUrl: linkedInCertificationsUrl,
  },
  {
    id: "flutter-udemy",
    name: "Flutter and Dart: The Complete Guide",
    issuer: "Udemy",
    status: "earned",
    issuedDate: "2023-01-01",
    issuedLabel: "Jan 2023",
    badge: "Flutter",
    credentialUrl:
      "https://www.linkedin.com/posts/yan-naing-htwe-a6a829228_flutter-activity-7207631364966281216-owcX",
  },
  {
    id: "fe-itpec",
    name: "Fundamental Information Technology Engineer Examination",
    issuer: "Information-technology Promotion Agency, Japan (IPA)",
    status: "earned",
    issuedDate: "2019-10-01",
    issuedLabel: "Oct 2019",
    badge: "FE",
    credentialUrl:
      "https://itpec.org/statsandresults/all-passers-information/Myanmar/2019A_FE.pdf",
  },
  {
    id: "it-passport",
    name: "Information Technology Passport",
    issuer: "Information-technology Promotion Agency, Japan (IPA)",
    status: "earned",
    issuedDate: "2019-04-01",
    issuedLabel: "Apr 2019",
    badge: "IT",
    credentialUrl:
      "https://itpec.org/statsandresults/all-passers-information/Myanmar/2019S_IP.pdf",
  },
];

function sortCertifications(certs: Certification[]): Certification[] {
  return [...certs].sort((a, b) => {
    const byDate = b.issuedDate.localeCompare(a.issuedDate);
    if (byDate !== 0) return byDate;

    const aHasCred = a.credentialUrl ? 1 : 0;
    const bHasCred = b.credentialUrl ? 1 : 0;
    return bHasCred - aHasCred;
  });
}

export const certifications = sortCertifications(linkedInCertifications);
