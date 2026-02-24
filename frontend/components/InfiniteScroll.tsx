import React, { useRef, useEffect } from "react";

interface InfiniteScrollProps {
  loadMore: () => void;
  hasMore: boolean;
  loading: boolean;
  children: React.ReactNode;
}

const InfiniteScroll: React.FC<InfiniteScrollProps> = ({
  loadMore,
  hasMore,
  loading,
  children,
}) => {
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!busyRef.current && !loading) {
            busyRef.current = true;
            loadMore();

            setTimeout(() => {
              busyRef.current = false;
            }, 100);
          }
        }
      },
      { threshold: 1 },
    );

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [hasMore, loading, loadMore]);

  return (
    <>
      {children}
      <div ref={loaderRef} />
    </>
  );
};

export default InfiniteScroll;
