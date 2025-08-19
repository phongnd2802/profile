"use client";

import { motion } from "framer-motion";

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return <div>{children}</div>;
}

export const MotionDiv = motion.div;
export const MotionSpan = motion.span;
export const MotionH2 = motion.h2;
export const MotionA = motion.a;
