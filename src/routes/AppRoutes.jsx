import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { HomePage } from '../pages/HomePage';
import { CatalogPage } from '../pages/CatalogPage';
import { BookDetailPage } from '../pages/BookDetailPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { MyRentalsPage } from '../pages/MyRentalsPage';
import { ProfilePage } from '../pages/ProfilePage';
import { DashboardPage } from '../pages/admin/DashboardPage';
import { AdminBooksPage } from '../pages/admin/AdminBooksPage';
import { AdminStockPage } from '../pages/admin/AdminStockPage';
import { AdminUsersPage } from '../pages/admin/AdminUsersPage';
import { AdminRentalsPage } from '../pages/admin/AdminRentalsPage';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="catalogo" element={<CatalogPage />} />
          <Route path="livros/:id" element={<BookDetailPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="registro" element={<RegisterPage />} />

          <Route
            path="meus-alugueis"
            element={
              <ProtectedRoute>
                <MyRentalsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="perfil"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="livros" element={<AdminBooksPage />} />
            <Route path="estoque" element={<AdminStockPage />} />
            <Route path="usuarios" element={<AdminUsersPage />} />
            <Route path="alugueis" element={<AdminRentalsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
