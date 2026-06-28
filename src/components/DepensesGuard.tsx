import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

type Props = { children: ReactNode };

function AuthHooks({ children }: Props) {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // On tente le refresh token
        const r = await fetch(`${import.meta.env.VITE_API_URL}/api/refresh-token`, {
          method: "POST",
          credentials: "include",
        });

        if (!r.ok) {
          navigate("/inscription");
          return;
        }

        // Vérifier endpoint protégé
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/depenses`, {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) {
          navigate("/inscription");
        }
      } catch {
        navigate("/inscription");
      } finally {
        setChecking(false);
      }
    };

    checkAuth();
  }, [navigate]);

  if (checking) return null; // on n'affiche rien tant qu'on vérifie

  return <>{children}</>;
}

export { AuthHooks };
