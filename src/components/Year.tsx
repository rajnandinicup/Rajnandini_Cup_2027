"use client";
import { useEffect, useState } from "react";
export default function Year({ fallback }: { fallback: number }) {
  const [y, setY] = useState(fallback);
  useEffect(() => setY(new Date().getFullYear()), []);
  return <>{y}</>;
}
