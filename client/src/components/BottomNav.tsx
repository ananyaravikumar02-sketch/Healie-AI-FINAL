import { Link, useLocation } from "wouter";
import { Activity, Heart, BookOpen, User } from "lucide-react";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Activity, label: "Monitor", testId: "nav-monitor" },
    { path: "/comfort", icon: Heart, label: "Comfort", testId: "nav-comfort" },
    { path: "/journal", icon: BookOpen, label: "Journal", testId: "nav-journal" },
    { path: "/profile", icon: User, label: "Profile", testId: "nav-profile" },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-card border-t border-card-border z-50 safe-area-bottom"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex justify-around items-center h-16 max-w-2xl mx-auto px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              data-testid={item.testId}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full hover-elevate active-elevate-2 rounded-md"
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon
                className={`w-8 h-8 ${
                  isActive ? "text-primary fill-current" : "text-muted-foreground"
                }`}
                strokeWidth={isActive ? 2.5 : 2}
                aria-hidden="true"
              />
              <span
                className={`text-xs font-medium ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
