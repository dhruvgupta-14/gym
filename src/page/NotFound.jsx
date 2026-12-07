import { Link } from "react-router-dom";
import { Dumbbell, Home } from "lucide-react";
import Layout from "@/shared/Layout";

const NotFound = () => (
  <Layout>
    <div className="container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <div className="relative">
        <p className="animate-scale-in font-display text-[7rem] font-extrabold leading-none text-gradient animate-gradient-x sm:text-[10rem]">
          404
        </p>
        <Dumbbell className="absolute -right-6 -top-2 h-12 w-12 animate-float text-brand-500 sm:h-16 sm:w-16" />
      </div>
      <h1 className="mt-4 animate-fade-up text-2xl font-bold sm:text-3xl" style={{ animationDelay: "120ms" }}>
        This page skipped leg day
      </h1>
      <p className="mt-2 max-w-md animate-fade-up text-muted-foreground" style={{ animationDelay: "200ms" }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex animate-fade-up items-center gap-2 rounded-full bg-brand-500 px-7 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-600"
        style={{ animationDelay: "280ms" }}
      >
        <Home className="h-4 w-4" /> Back to home
      </Link>
    </div>
  </Layout>
);

export default NotFound;
