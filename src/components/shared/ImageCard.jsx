import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";

export default function ImageCard({ photo }) {
  return (
    <Box
      sx={{
        border: "1px solid #e0e0e0",
        borderRadius: 2,
        overflow: "hidden",
        backgroundColor: "#fafafa",
        display: "flex",
        flexDirection: "column",
        height: 240,
      }}
    >
      <Box
        sx={{
          width: "100%",
          height: 180,
          overflow: "hidden",
        }}
      >
        <img
          src={photo.urls.small}
          alt={photo.alt_description || photo.user.name}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </Box>

      <Box
        sx={{
          p: 1,
          minHeight: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <Typography variant="body2" noWrap sx={{ fontWeight: 500 }}>
          {photo.user.name}
        </Typography>
      </Box>
    </Box>
  );
}

ImageCard.propTypes = {
  photo: PropTypes.shape({
    id: PropTypes.string.isRequired,
    urls: PropTypes.shape({
      small: PropTypes.string.isRequired,
    }).isRequired,
    alt_description: PropTypes.string,
    user: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};
