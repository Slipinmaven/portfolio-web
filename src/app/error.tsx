"use client";

import { ErrorContent } from "./error-content";

export default function Error({
  retry,
}: Readonly<{
  error: Error & { digest?: string };
  retry: () => void;
}>) {
  return <ErrorContent retry={retry} />;
}
