"use client";

import { ErrorContent } from "./error-content";

export default function GlobalError({
  retry,
}: Readonly<{
  error: Error & { digest?: string };
  retry: () => void;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <ErrorContent retry={retry} />
      </body>
    </html>
  );
}
