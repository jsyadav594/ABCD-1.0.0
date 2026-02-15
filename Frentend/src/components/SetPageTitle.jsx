import { useEffect } from "react";

export default function SetPageTitle({ title }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);
  return null;
}
