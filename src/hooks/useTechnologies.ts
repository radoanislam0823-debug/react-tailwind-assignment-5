import { useEffect, useState } from "react";

export type TechCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Language"
  | "Styling"
  | "DevOps"
  | "Tools";

export type TechDifficulty =
  | "Beginner-Friendly"
  | "Intermediate"
  | "Advanced";

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  description: string;
  icon: string;
  rating: number;
  difficulty: TechDifficulty;
  badge: string;
}

export function useTechnologies() {
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchTechnologies() {
      try {
        setIsLoading(true);
        const response = await fetch("/technologies.json");
        if (!response.ok) {
          throw new Error(`Failed to fetch technologies (${response.status})`);
        }
        const data: Technology[] = await response.json();
        if (isMounted) {
          setTechnologies(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Could not load technologies"
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchTechnologies();

    return () => {
      isMounted = false;
    };
  }, []);

  return { technologies, isLoading, error };
}