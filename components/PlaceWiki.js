"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";

// Shows a short summary of a place from Wikipedia.
// It calls Wikipedia's free public REST API (no key needed).
// It has 4 states: "loading", "success", "empty" and "error".
export default function PlaceWiki({ title }) {
  const [status, setStatus] = useState("loading");
  const [summary, setSummary] = useState(null);

  // Every click on "Try again" adds 1, and that runs the fetch again.
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    // If the user leaves the page before the answer comes,
    // we ignore the old answer.
    let ignore = false;

    // Wikipedia titles use _ instead of spaces, e.g. "Sultan_Battery".
    const url =
      "https://en.wikipedia.org/api/rest_v1/page/summary/" +
      encodeURIComponent(title.replaceAll(" ", "_"));

    fetch(url)
      .then((response) => {
        // 404 = Wikipedia has no article with this title.
        if (response.status === 404) {
          return null;
        }
        // Any other problem (500, 503...) is an error.
        if (!response.ok) {
          throw new Error("Wikipedia error " + response.status);
        }
        return response.json();
      })
      .then((data) => {
        if (ignore) return;

        // No article, or a "disambiguation" page (a list of many topics).
        if (!data || data.type === "disambiguation" || !data.extract) {
          setStatus("empty");
          return;
        }

        setSummary({
          text: data.extract,
          link: data.content_urls.desktop.page,
        });
        setStatus("success");
      })
      .catch(() => {
        // No internet, or Wikipedia is down.
        if (!ignore) setStatus("error");
      });

    // Cleanup: runs when the component is removed from the page.
    return () => {
      ignore = true;
    };
  }, [title, retryCount]);

  function handleRetry() {
    setStatus("loading");
    setRetryCount(retryCount + 1);
  }

  return (
    <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-[2px] text-terracotta">
        From Wikipedia
      </p>

      {/* 1. Loading: grey lines that pulse */}
      {status === "loading" && (
        <div className="mt-4 space-y-2 animate-pulse" aria-label="Loading Wikipedia summary">
          <div className="h-3 w-full rounded bg-sand/40" />
          <div className="h-3 w-11/12 rounded bg-sand/40" />
          <div className="h-3 w-2/3 rounded bg-sand/40" />
        </div>
      )}

      {/* 2. Success: the summary and a link */}
      {status === "success" && (
        <>
          <p className="mt-3 text-sm leading-relaxed">{summary.text}</p>
          <a
            href={summary.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-bold text-teal underline hover:text-terracotta"
          >
            Read more on Wikipedia →
          </a>
        </>
      )}

      {/* 3. Empty: Wikipedia has no article */}
      {status === "empty" && (
        <p className="mt-3 text-sm text-teal">
          Wikipedia doesn&apos;t have an article on this place yet. The story
          above is all we have for now.
        </p>
      )}

      {/* 4. Error: the request failed */}
      {status === "error" && (
        <div className="mt-3">
          <p className="text-sm text-terracotta">
            Couldn&apos;t load the Wikipedia summary. Check your internet and try
            again.
          </p>
          <Button onClick={handleRetry} variant="outline" className="mt-3">
            Try again
          </Button>
        </div>
      )}
    </section>
  );
}