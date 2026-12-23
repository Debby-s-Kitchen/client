import { useState, useEffect } from "react";
import { supabase } from "../SupabaseClient";
import { toast } from "sonner";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setIsLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          console.error(error.message);
          return;
        }

        setUser(data.session?.user ?? null);
      } catch (error) {
        toast.error("Something went wrong: " + error.message);
      } finally {
        setIsLoading(false);
      }
    };

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      }
    );

    

    getUser();

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.log(error.message);
  } else {
    console.log("Signed out successfully");
  }
};

  return (
    <AuthContext.Provider value={{ user, loading, handleSignOut }}>
      {children}
    </AuthContext.Provider>
  );
};