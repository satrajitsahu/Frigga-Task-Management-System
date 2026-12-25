
import { CheckSquare, LayoutDashboard } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <CheckSquare size={24} />
        </div>
        <div>
          <h1>Frigga</h1>
          <span>Task Management</span>
        </div>
      </div>

      <div className="header-label flex items-center gap-2">
        <LayoutDashboard size={18} />
        <span>Workspace</span>
      </div>
    </header>
  );
}

export default Header;
