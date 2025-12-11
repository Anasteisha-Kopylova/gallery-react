import PropTypes from "prop-types";
import { Box, Button, CircularProgress } from "@mui/material";

const LoadMoreButton = ({ isLoading, hasNextPage, onClick }) => {
  return (
    <Box
      sx={{ mt: 3, mb: 2, height: 40, display: "flex", alignItems: "center" }}
    >
      {hasNextPage && (
        <Button
          variant="contained"
          onClick={onClick}
          disabled={isLoading}
          sx={{ minWidth: 120 }}
        >
          {isLoading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            "Load More"
          )}
        </Button>
      )}
    </Box>
  );
};

LoadMoreButton.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  hasNextPage: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default LoadMoreButton;
