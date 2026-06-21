import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./components/pages/LandingPage";
import { LoginPage } from "./components/pages/LoginPage";
import { UserDashboard } from "./components/pages/UserDashboard";
import { BookAppointment } from "./components/pages/BookAppointment";
import { OrderTracking } from "./components/pages/OrderTracking";
import { PaymentPage } from "./components/pages/PaymentPage";
import { UserProfile } from "./components/pages/UserProfile";
import { StaffDashboard } from "./components/pages/StaffDashboard";
import { OrderManagement } from "./components/pages/OrderManagement";
import { CustomerManagement } from "./components/pages/CustomerManagement";
import { DeliveryManagement } from "./components/pages/DeliveryManagement";
import { ReportsAnalytics } from "./components/pages/ReportsAnalytics";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "login", Component: LoginPage },
      { path: "dashboard", Component: UserDashboard },
      { path: "book", Component: BookAppointment },
      { path: "tracking", Component: OrderTracking },
      { path: "payment", Component: PaymentPage },
      { path: "profile", Component: UserProfile },
      { path: "staff", Component: StaffDashboard },
      { path: "staff/orders", Component: OrderManagement },
      { path: "staff/customers", Component: CustomerManagement },
      { path: "staff/delivery", Component: DeliveryManagement },
      { path: "staff/reports", Component: ReportsAnalytics },
    ],
  },
]);
