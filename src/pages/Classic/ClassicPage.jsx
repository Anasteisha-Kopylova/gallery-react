import { Box, Typography, Alert, AlertTitle } from "@mui/material";

import { usePaginatedPhotos } from "../../hooks/usePaginatedPhotos";
import ImageList from "../../components/shared/ImageList";
import ClassicSkeleton from "../../components/classic/ClassicSkeleton";
import PaginationButtons from "../../components/classic/PaginationButtons";

export default function Classic() {
  const { photos, currentPage, totalPages, isLoading, error, loadPage } =
    usePaginatedPhotos();

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {error && (
        <Alert severity="error" sx={{ mb: 2, width: "100%", maxWidth: 900 }}>
          <AlertTitle>Error</AlertTitle>
          Failed to load photos — <strong>{error}</strong>
        </Alert>
      )}

      {isLoading && photos.length === 0 && <ClassicSkeleton />}

      {!isLoading && photos.length === 0 && !error && (
        <Typography>No photos found.</Typography>
      )}

      {photos.length > 0 && <ImageList photos={photos} />}

      {totalPages > 1 && (
        <PaginationButtons
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={loadPage}
          disabled={isLoading}
        />
      )}
    </Box>
  );
}
