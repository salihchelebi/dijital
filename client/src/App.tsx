import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Home from "@/pages/Home";
import Categories from "@/pages/Categories";
import ProductDetail from "@/pages/ProductDetail";
import Auth from "@/pages/Auth";
import VerifyEmail from "@/pages/VerifyEmail";
import SelectRole from "@/pages/SelectRole";
import SellerAddProduct from "@/pages/SellerAddProduct";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import SellerPanel from "@/pages/SellerPanel";
import CartPage from "@/pages/CartPage";
import OrdersPage from "@/pages/OrdersPage";
import WalletPage from "@/pages/WalletPage";
import MessagesPage from "@/pages/MessagesPage";
import NotificationsPage from "@/pages/NotificationsPage";
import SearchPage from "@/pages/SearchPage";
import DealsPage from "@/pages/DealsPage";
import HelpPage from "@/pages/HelpPage";
import MarketplacePage from "@/pages/MarketplacePage";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/CartContext";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/categories"} component={Categories} />
      <Route path={"/marketplace"} component={MarketplacePage} />
      <Route path={"/deals"} component={DealsPage} />
      <Route path={"/help"} component={HelpPage} />
      <Route path={"/search"} component={SearchPage} />
      <Route path={"/product/:id"} component={ProductDetail} />
      <Route path={"/auth"} component={Auth} />
      <Route path={"/login"} component={Auth} />
      <Route path={"/register"} component={Auth} />
      <Route path={"/verify-email"} component={VerifyEmail} />
      <Route path={"/select-role"} component={SelectRole} />
      <Route path={"/cart"} component={CartPage} />
      <Route path={"/wallet"} component={WalletPage} />
      <Route path={"/orders"} component={OrdersPage} />
      <Route path={"/buyer"} component={OrdersPage} />
      <Route path={"/messages"} component={MessagesPage} />
      <Route path={"/notifications"} component={NotificationsPage} />
      <Route path={"/seller/add-product"} component={SellerAddProduct} />
      <Route path={"/admin/login"} component={AdminLogin} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin/:rest*"} component={AdminDashboard} />
      <Route path={"/seller"} component={SellerPanel} />
      <Route path={"/seller/:rest*"} component={SellerPanel} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <TooltipProvider>
          <Toaster />
          <CartProvider>
            <Router />
          </CartProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
