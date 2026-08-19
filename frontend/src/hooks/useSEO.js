import { useEffect } from "react";
import { COMPANY_NAME } from "../config";

export function useSEO({ title, description }) {
  useEffect(() => {
    // Update document title
    document.title = `${title} | ${COMPANY_NAME}`;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description || `Wedding Lawns, Rooms & Brick Supply by ${COMPANY_NAME}`);
    }
  }, [title, description]);
}
