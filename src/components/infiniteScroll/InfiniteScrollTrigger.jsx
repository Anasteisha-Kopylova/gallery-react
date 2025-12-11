import { forwardRef } from "react";
import PropTypes from "prop-types";
import { Box, CircularProgress, Typography } from "@mui/material";

const InfiniteScrollTrigger = forwardRef(
  ({ isLoading, hasNextPage, hasPhotos }, ref) => {
    return (
      <Box
        ref={ref}
        sx={{
          height: 50,
          mt: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {isLoading && hasPhotos && <CircularProgress />}

        {!hasNextPage && hasPhotos && (
          <Typography>You have seen it all</Typography>
        )}
      </Box>
    );
  }
);

InfiniteScrollTrigger.displayName = "InfiniteScrollTrigger";

InfiniteScrollTrigger.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  hasNextPage: PropTypes.bool.isRequired,
  hasPhotos: PropTypes.bool.isRequired,
};

export default InfiniteScrollTrigger;
