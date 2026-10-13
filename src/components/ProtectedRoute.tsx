import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthenticated(!!session);
      setLoading(false);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthenticated(!!session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && !authenticated) {
      navigate("/login", { replace: true });
    }
  }, [loading, authenticated, navigate]);

  if (loading || !authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted">
        <p className="text-muted-foreground">جاري التحقق...</p>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
