import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BlogContent } from "./blog-content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on AI engineering, AWS, Spring Boot, SaaS development, and career growth.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <BlogContent />
      <Footer />
    </>
  );
}
