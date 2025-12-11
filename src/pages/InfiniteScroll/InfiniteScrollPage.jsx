import React, { useEffect, useRef } from "react";
import { Box, Alert, AlertTitle } from "@mui/material";
import { useInView } from "react-intersection-observer";

import { useInfiniteScroll } from "../../hooks/useInfiniteScroll";
import ImageList from "../../components/shared/ImageList";
import InfiniteScrollTrigger from "../../components/infiniteScroll/InfiniteScrollTrigger";
import ClassicSkeleton from "../../components/classic/ClassicSkeleton";

const InfiniteScroll = () => {
  const { photos, isLoading, error, hasNextPage, loadNextPage } = useInfiniteScroll();

  const hasInitialLoad = useRef(false);

  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  useEffect(() => {
    if (!hasInitialLoad.current) {
      loadNextPage();
      hasInitialLoad.current = true;
    }
  }, [loadNextPage]);

  useEffect(() => {
    if (inView && hasNextPage && photos.length > 0 && !isLoading) {
      loadNextPage();
    }
  }, [inView, hasNextPage, photos.length, loadNextPage, isLoading]);

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {isLoading && photos.length === 0 && <ClassicSkeleton />}

      {photos.length > 0 && <ImageList photos={photos} />}

      <InfiniteScrollTrigger
        ref={ref}
        isLoading={isLoading}
        hasNextPage={hasNextPage}
        hasPhotos={photos.length > 0}
      />

      {error && (
        <Alert severity="error" sx={{ mt: 2, width: "100%", maxWidth: 900 }}>
          <AlertTitle>Error</AlertTitle>
          Failed to load photos — <strong>{error}</strong>
        </Alert>
      )}
    </Box>
  );
};

export default InfiniteScroll;
