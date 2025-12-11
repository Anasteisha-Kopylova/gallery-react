import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import { Outlet, NavLink } from "react-router-dom";
import { ROUTES } from "../../routes/routes.config";

export default function AppLayout() {
  return (
    <Box>
      <AppBar position="static">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6">Photo Gallery</Typography>
          <Stack direction="row" spacing={2}>
            {ROUTES.filter((r) => r.nav).map((route) => (
              <Button
                key={route.path}
                component={NavLink}
                to={route.path}
                color="inherit"
                sx={{
                  "&.active": {
                    borderBottom: "2px solid white",
                  },
                }}
              >
                {route.label}
              </Button>
            ))}
          </Stack>
        </Toolbar>
      </AppBar>

      <Container component="main" sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}
