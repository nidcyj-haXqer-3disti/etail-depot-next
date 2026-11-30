#!/usr/bin/env node
import { reviewSearchPolicy, formatSearchReview } from "./search-review.ts";
const args = process.argv.slice(2);
if (args.length && (args.length !== 1 || args[0] !== "--json")) throw new Error("Usage: pnpm review:search [--json]");
const report = reviewSearchPolicy();
console.log(args[0] === "--json" ? JSON.stringify(report, null, 2) : formatSearchReview(report));
