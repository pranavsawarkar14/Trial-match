import { Switch, Route, useLocation } from "wouter";
import Header from "./components/Header";
import Landing from "./pages/Landing";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Trials from "./pages/Trials";
import About from "./pages/About";
import PatientDashboard from "./pages/PatientDashboard";
import MyTrials from "./pages/MyTrials";
import SearchTrials from "./pages/Search";
import Settings from "./pages/Settings";
import UploadReports from "./pages/UploadReports";
import EligibilityStatus from "./pages/EligibilityStatus";
import Profile from "./pages/Profile";
import OrganizationDashboard from "./pages/OrganizationDashboard";
import OrganizationAnalytics from "./pages/OrganizationAnalytics";
import OrganizationSearch from "./pages/OrganizationSearch";
import OrganizationSettings from "./pages/OrganizationSettings";
import OrganizationTrials from "./pages/OrganizationTrials";
import CreateTrial from "./pages/CreateTrial";
import Contact from "./pages/Contact";

function App() {
  const [location] = useLocation();
  
  // Routes where header should be hidden (dashboard and other authenticated pages)
  const hideHeaderRoutes = ["/dashboard", "/my-trials", "/search-trials", "/upload-reports", "/eligibility-status", "/profile", "/settings", "/org-dashboard", "/org-analytics", "/org-search", "/org-settings", "/org-trials", "/create-trial"];
  const shouldHideHeader = hideHeaderRoutes.includes(location);

  return (
    <div className="min-h-screen bg-gray-50">
      {!shouldHideHeader && <Header />}
      <main>
        <Switch>
          <Route path="/" component={Landing} />
          <Route path="/register" component={Register} />
          <Route path="/login" component={Login} />
          <Route path="/dashboard" component={PatientDashboard} />
          <Route path="/my-trials" component={MyTrials} />
          <Route path="/search-trials" component={SearchTrials} />
          <Route path="/upload-reports" component={UploadReports} />
          <Route path="/eligibility-status" component={EligibilityStatus} />
          <Route path="/profile" component={Profile} />
          <Route path="/settings" component={Settings} />
          <Route path="/trials" component={Trials} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          {/* Organization Routes */}
          <Route path="/org-dashboard" component={OrganizationDashboard} />
          <Route path="/org-trials" component={OrganizationTrials} />
          <Route path="/create-trial" component={CreateTrial} />
          <Route path="/org-analytics" component={OrganizationAnalytics} />
          <Route path="/org-search" component={OrganizationSearch} />
          <Route path="/org-settings" component={OrganizationSettings} />
          <Route>
            <div className="p-8 text-center">
              <h1 className="text-2xl font-bold">Page Not Found</h1>
              <p>The page you're looking for doesn't exist.</p>
            </div>
          </Route>
        </Switch>
      </main>
    </div>
  );
}

export default App;