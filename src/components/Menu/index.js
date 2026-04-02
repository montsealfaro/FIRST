import "./menu.css"
import React, { useState } from "react";

function Menu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);

  return (
    <div className="menu">
      {/* Botón principal */}
      <i class="bi bi-back" onClick={() => setMenuOpen(!menuOpen)} ></i>

      {/* Submenú */}
      {menuOpen && (
        <div className="submenu">
          <button onClick={() => setSubmenuOpen(!submenuOpen)}>
            Opción 1 
          </button>

          {/* Sub-submenú */}
          {submenuOpen && (
            <div className="subsubmenu">
              <button>1</button>
              <button>2</button>
            </div>
          )}

          <button>Opción 2</button>
          <button>Opción 3</button>
        </div>
      )}
    </div>
  );
}

export default Menu;