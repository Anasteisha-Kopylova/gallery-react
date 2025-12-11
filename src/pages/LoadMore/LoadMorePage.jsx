import React, { useEffect, useRef } from "react";
import { Box, Alert, AlertTitle } from "@mui/material";

import { useLoadMore } from "../../hooks/useLoadMore";
import ImageList from "../../components/shared/ImageList";
import LoadMoreButton from "../../components/loadMore/LoadMoreButton";
import ClassicSkeleton from "../../components/classic/ClassicSkeleton";

const LoadMore = () => {
  const { photos, isLoading, error, hasNextPage, loadNextPage } = useLoadMore();

  const hasInitialLoad = useRef(false);

  useEffect(() => {
    if (!hasInitialLoad.current) {
      loadNextPage();
      hasInitialLoad.current = true;
    }
  }, [loadNextPage]);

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

      <LoadMoreButton
        isLoading={isLoading}
        hasNextPage={hasNextPage}
        onClick={loadNextPage}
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

export default LoadMore;
