"use client";

import Image, { ImageProps } from "next/image";
import { motion } from "framer-motion";

type RevealImageProps = Omit<ImageProps, "alt"> & { alt: string };

export default function RevealImage({ alt, ...props }: RevealImageProps) {
  return (
    <motion.div
      initial={{ filter: "blur(12px)", opacity: 0 }}
      whileInView={{ filter: "blur(0px)", opacity: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <Image alt={alt} {...props} />
    </motion.div>
  );
}
