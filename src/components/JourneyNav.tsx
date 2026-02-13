import { useNavigate, useLocation } from "react-router-dom";
import { pages } from "@/data/content";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const JourneyNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentIndex = pages.findIndex((p) => p.path === location.pathname);

  const prev = currentIndex > 0 ? pages[currentIndex - 1] : null;
  const next = currentIndex < pages.length - 1 ? pages[currentIndex + 1] : null;

  return (
    <div className="w-full">
      {/* Progress dots */}
      <div className="flex justify-center gap-2 mb-6">
        {pages.map((page, i) => (
          <button
            key={page.path}
            onClick={() => navigate(page.path)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === currentIndex
                ? "bg-primary scale-125"
                : i < currentIndex
                ? "bg-rose-medium"
                : "bg-border"
            }`}
            title={page.label}
          />
        ))}
      </div>

      {/* Prev / Next buttons */}
      <div className="flex justify-between items-center max-w-md mx-auto">
        {prev ? (
          <Button
            variant="ghost"
            onClick={() => navigate(prev.path)}
            className="text-primary hover:text-primary/80 font-body"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            {prev.label}
          </Button>
        ) : (
          <div />
        )}
        {next ? (
          <Button
            variant="ghost"
            onClick={() => navigate(next.path)}
            className="text-primary hover:text-primary/80 font-body"
          >
            {next.label}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};

export default JourneyNav;
