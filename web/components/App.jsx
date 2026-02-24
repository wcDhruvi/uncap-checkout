import { AppType, Provider as GadgetProvider, useGadget, } from "@gadgetinc/react-shopify-app-bridge";
import { NavMenu } from "@shopify/app-bridge-react";
import { Box, Card, Page, Spinner, Text, Frame, FooterHelp } from "@shopify/polaris";
import { useEffect } from "react";
import { Link, Outlet, Route, RouterProvider, createBrowserRouter, createRoutesFromElements, useLocation, useNavigate, } from "react-router";
import { api } from "../api";
import { IndexPage } from "../routes/index";
import { ShopProvider } from "../providers";
import PaymentCustomizationPage from "../routes/paymentCustomization/Index";
import ShippingCustomizationPage from "../routes/shippingCustomization/Index";
import PaymentTypePage from "../routes/paymentCustomization/PaymentTypePage";
import PricingPlan from "../routes/PricingPlan";
import Support from "../routes/Support";
import ShippingTypePage from "../routes/shippingCustomization/ShippingTypePage";

import "./App.css";
import Settings from "../routes/Setting";

function Error404() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const appURL = process.env.GADGET_PUBLIC_SHOPIFY_APP_URL;

    if (appURL && location.pathname === new URL(appURL).pathname) {
      navigate("/", { replace: true });
    }
  }, [location.pathname]);

  return <div>404 not found</div>;
}

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route index element={<IndexPage />} />
        <Route path='/payments'>
          <Route index element={<PaymentCustomizationPage />} />
          <Route path=':type/:id' element={<PaymentTypePage />} />
        </Route>
        <Route path='/shipping'>
          <Route index element={<ShippingCustomizationPage />} />
          <Route path=':type/:id' element={<ShippingTypePage />} />
        </Route>
        <Route path='/settings'>
          <Route index element={<Settings />} />
          <Route path="plan-price" element={<PricingPlan />} />
        </Route>
        <Route path="/support" element={<Support />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    )
  );

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

function Layout() {
  return (
    <GadgetProvider
      type={AppType.Embedded}
      shopifyApiKey={window.gadgetConfig.apiKeys.shopify}
      api={api}
    >
      <AuthenticatedApp />
    </GadgetProvider>
  );
}

function AuthenticatedApp() {
  // we use `isAuthenticated` to render pages once the OAuth flow is complete!
  const { isAuthenticated, loading } = useGadget();
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          width: "100%",
        }}
      >
        <Spinner accessibilityLabel="Spinner example" size="large" />
      </div>
    );
  }
  return isAuthenticated ? <EmbeddedApp /> : <UnauthenticatedApp />;
}

function EmbeddedApp() {
  return (
    <>
      <Frame>
        <ShopProvider>

          <Outlet />
          <FooterHelp>
            <Text>
              if you need any help, please{' '}
              <a href="mailto:support@uncap.com" target="_blank">Contact us</a>

            </Text>
          </FooterHelp>
        </ShopProvider>
      </Frame>
      <NavMenu>
        <Link to="/" rel="home">
          Shop Information
        </Link>
        <Link to='/payments'>
          Payment Customization
        </Link>
        <Link to='/shipping'>
          Shipping Customization
        </Link>
        <Link to='/settings'>
          Setting
        </Link>
      </NavMenu>
    </>
  );
}

function UnauthenticatedApp() {
  return (
    <Page>
      <div style={{ height: "80px" }}>
        <Card padding="500">
          <Text variant="headingLg" as="h1">
            App must be viewed in the Shopify Admin
          </Text>
          <Box paddingBlockStart="200">
            <Text variant="bodyLg" as="p">
              Edit this page:{" "}
              <a
                href={`/edit/${process.env.GADGET_PUBLIC_APP_ENV}/files/web/components/App.jsx`}
              >
                web/components/App.jsx
              </a>
            </Text>
          </Box>
        </Card>
      </div>
    </Page>
  );
}

export default App;
