import { useEffect } from "react";

/**
 * Lightweight document <title> and <meta name="description"> updater for multi-page SEO.
 * Makes zero visual, layout, or animation changes.
 */
export default function usePageSeo({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
  }, [title, description]);
}
