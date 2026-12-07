import { Link } from "react-router-dom";
import { ArrowLeft, Hammer } from "lucide-react";
import AccountLayout from "@/shared/AccountLayout";

const ComingSoon = ({ title }) => (
  <AccountLayout title={title} subtitle="This section is under construction.">
    <div className="card-surface flex flex-col items-center px-6 py-20 text-center">
      <span className="flex h-20 w-20 animate-float items-center justify-center rounded-2xl bg-brand-500/10 text-brand-500">
        <Hammer className="h-10 w-10" />
      </span>
      <h2 className="mt-6 text-2xl font-bold">Coming soon</h2>
      <p className="mt-2 max-w-md text-muted-foreground">
        We&apos;re still building <span className="font-semibold text-foreground">{title}</span>. Check back in a
        little while!
      </p>
      <Link
        to="/user/editProfile"
        className="group mt-8 inline-flex items-center gap-2 rounded-full border-2 border-brand-500 px-6 py-2.5 font-semibold transition-all duration-300 hover:bg-brand-500 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to profile
      </Link>
    </div>
  </AccountLayout>
);

export default ComingSoon;
