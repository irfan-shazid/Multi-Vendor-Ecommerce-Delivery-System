"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Github, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl mart-gradient-bg flex items-center justify-center ring-1 ring-black/5">
                <ShoppingBag className="w-[18px] h-[18px] text-white" />
              </div>
              <span className="text-lg font-display font-extrabold tracking-tight text-foreground">
                Green<span className="text-primary">Mart</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              A multi-vendor grocery marketplace connecting shoppers, local vendors and
              delivery partners — fresh produce and daily essentials on one platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Quick Links
            </h4>
            <div className="space-y-2.5">
              {[
                { href: "/shop", label: "Shop" },
                { href: "/blog", label: "Blog" },
                { href: "/faq", label: "FAQ" },
                { href: "/help", label: "Help Center" },
                { href: "/login", label: "Sign In" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Connect
            </h4>
            <div className="flex gap-2.5">
              <a
                href="#"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
              >
                <Github className="w-[18px] h-[18px]" />
              </a>
              <a
                href="#"
                aria-label="Email"
                className="w-10 h-10 rounded-lg border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
              >
                <Mail className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Green Mart. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/70">Built with Next.js &amp; Prisma</p>
        </div>
      </div>
    </footer>
  );
}
