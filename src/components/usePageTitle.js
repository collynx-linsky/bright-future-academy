import { useEffect } from "react";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Bright Future Academy` : "Bright Future Academy";
  }, [title]);
}