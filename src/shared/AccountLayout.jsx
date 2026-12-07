import Layout from "./Layout";
import Sidebar from "./Sidebar";

/** Layout for the "My Account" section: page banner + sidebar + content. */
const AccountLayout = ({ title, subtitle, children }) => (
  <Layout
    title={title}
    subtitle={subtitle}
    breadcrumb={[{ label: "Home", to: "/" }, { label: "My Account", to: "/user/editProfile" }, { label: title }]}
    className="bg-muted/40"
  >
    <div className="container flex flex-col gap-6 py-8 md:flex-row md:gap-8 md:py-12">
      <Sidebar />
      <div className="min-w-0 flex-1 animate-fade-up" style={{ animationDelay: "100ms" }}>
        {children}
      </div>
    </div>
  </Layout>
);

export default AccountLayout;
