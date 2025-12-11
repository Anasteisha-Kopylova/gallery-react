import PropTypes from "prop-types";
import { Pagination, Stack } from "@mui/material";

export default function PaginationButtons({
  currentPage,
  totalPages,
  onPageChange,
  disabled,
}) {
  if (totalPages <= 1) return null;

  return (
    <Stack alignItems="center" sx={{ mt: 3, mb: 2 }}>
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={(e, value) => onPageChange(value)}
        disabled={disabled}
        showFirstButton
        showLastButton
        siblingCount={2}
        boundaryCount={1}
        shape="rounded"
        color="primary"
        sx={{
          "& .MuiPaginationItem-root": {
            borderRadius: "6px",
            fontSize: "14px",
          },

          "& .Mui-selected": {
            backgroundColor: "#007bff",
            color: "#fff",
            fontWeight: "bold",
          },

          "& .Mui-selected:hover": {
            backgroundColor: "#0069d9",
          },
        }}
      />
    </Stack>
  );
}

PaginationButtons.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

PaginationButtons.defaultProps = {
  disabled: false,
};
