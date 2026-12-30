"use client";

import React from "react";
import PaginationForBlog from "./paginationForBlog";
import { motion } from "framer-motion";
import { Button } from "../ui";
import BlogCard, { type BlogCardPost } from "./blogCard";
import { useRouter } from "nextjs-toploader/app";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default function AllBlogs({
  categories,
  posts,
  totalCount,
  page,
  activeCategory,
}: {
  posts: BlogCardPost[];
  totalCount: number;
  page: number;
  categories: { title: string; slug: string }[];
  activeCategory: string | null;
}) {
  const router = useRouter();

  return (
    <main className="min-h-screen text-foreground selection:bg-primary/20 selection:text-primary">
      <section className="container mx-auto px-6 pb-16 pt-24 md:pt-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary md:text-xs">
              The Engineering Journal
            </p>
            <h1 className="mb-6 text-[36px] font-black leading-[1.02] tracking-tighter text-foreground md:text-6xl lg:text-7xl">
              Insights.
            </h1>
            <p className="max-w-2xl text-base font-normal leading-relaxed text-muted-foreground md:text-lg lg:text-xl">
              Engineering, design, and strategy for building the next generation
              of digital products.
            </p>
          </motion.div>

          <ScrollArea className="w-full whitespace-nowrap pb-4 pt-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="flex w-max gap-2.5"
            >
              {categories.map((cat) => {
                const isActive =
                  activeCategory === cat.slug ||
                  (activeCategory === null && cat.title === "All");
                return (
                  <Button
                    variant="default"
                    key={cat.slug || "all"}
                    onClick={() => {
                      if (cat.title === "All") {
                        router.push("/insights");
                      } else {
                        router.push(
                          `/insights?category=${encodeURIComponent(cat.slug)}`
                        );
                      }
                    }}
                    className={`rounded-lg text-xs md:text-sm font-semibold ${
                      isActive
                        ? "bg-primary text-primary-foreground border border-primary"
                        : "border border-border bg-card text-foreground hover:border-primary hover:bg-muted"
                    }`}
                  >
                    {cat.title}
                  </Button>
                );
              })}
            </motion.div>
            <ScrollBar
              className="h-2 bg-muted [&>div]:bg-muted-foreground/40"
              orientation="horizontal"
            />
          </ScrollArea>
        </div>
      </section>

      <section className="container mx-auto mb-24 px-6">
        <div className="mb-12 flex items-center justify-between border-b border-border pb-4">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-black tracking-tight text-foreground"
          >
            {page > 1 ? "All Thinking" : "Latest Thinking"}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <BlogCard key={post._id} post={post} i={i} />
          ))}

          {posts.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-8 text-center md:col-span-2 lg:col-span-3">
              <div className="mb-4 h-12 w-12 animate-pulse rounded-full bg-slate-200" />
              <p className="font-medium text-slate-500">
                No articles in this category yet.
              </p>
            </div>
          ) : posts.length === 1 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-8 text-center">
              <div className="mb-4 h-12 w-12 animate-pulse rounded-full bg-slate-200" />
              <p className="font-medium text-slate-400">
                More articles incoming...
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {totalCount > 1 ? (
        <div className="container mx-auto px-6 py-12">
          <PaginationForBlog page={page} noOfPages={totalCount} />
        </div>
      ) : null}
    </main>
  );
}