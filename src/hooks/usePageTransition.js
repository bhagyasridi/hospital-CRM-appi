import { useState, useEffect } from "react";

export default function usePageTransition(page) {
  const [visible, setVisible] = useState(true);
  const [current, setCurrent] = useState(page);

  useEffect(() => {
    if (page === current) return;

    // hide current page
    setVisible(false);

    // wait for animation then switch page
    const timeout = setTimeout(() => {
      setCurrent(page);
      setVisible(true);
    }, 280);

    return () => clearTimeout(timeout);
  }, [page, current]);

  return { current, visible };
}