import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "../components/shared/AppLayout";
import { ROUTES } from "./routes.config";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="classic" replace />} />

        {ROUTES.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Route>
    </Routes>
  );
}
