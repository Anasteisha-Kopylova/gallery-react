import { Box, Skeleton } from "@mui/material";
import { PHOTOS_PER_PAGE } from "../../api/unsplash";

export default function ClassicSkeleton() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 2,
        width: "100%",
        maxWidth: 900,
        mb: 3,
      }}
    >
      {Array.from({ length: PHOTOS_PER_PAGE }, (_, i) => (
        <Box
          key={i}
          sx={{
            borderRadius: 2,
            overflow: "hidden",
            backgroundColor: "#fafafa",
            height: 240,
          }}
        >
          <Skeleton variant="rectangular" width="100%" height={180} />

          <Box sx={{ p: 1 }}>
            <Skeleton
              variant="text"
              height={20}
              width="80%"
              sx={{ mx: "auto" }}
            />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
