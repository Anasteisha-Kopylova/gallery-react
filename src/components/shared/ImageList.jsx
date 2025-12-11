import PropTypes from "prop-types";
import { Box } from "@mui/material";
import ImageCard from "./ImageCard";

export default function ImageList({ photos }) {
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
      {photos.map((photo) => (
        <ImageCard key={photo.id} photo={photo} />
      ))}
    </Box>
  );
}

ImageList.propTypes = {
  photos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      urls: PropTypes.shape({
        small: PropTypes.string.isRequired,
      }).isRequired,
      alt_description: PropTypes.string,
      user: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    })
  ).isRequired,
};
