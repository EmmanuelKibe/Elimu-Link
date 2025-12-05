import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 bg-red-100 rounded-lg flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-red-600" />
          </div>
        </div>

        <h1 className="text-6xl font-bold text-slate-900 mb-3">404</h1>
        <p className="text-2xl text-slate-600 mb-2">Page Not Found</p>
        <p className="text-lg text-slate-500 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get
          you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button className="bg-primary hover:bg-primary/90 text-white h-12 px-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <Link to="/verify">
            <Button
              variant="outline"
              className="h-12 px-8 border-primary text-primary hover:bg-primary/5"
            >
              Start Verification
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
