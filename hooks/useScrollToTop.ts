import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export function useScrollToTop() {
  const searchParams = useSearchParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [searchParams]);
}
