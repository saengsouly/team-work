import React from 'react';
import './Sidebar.css';
function Sidebar() {
  const menu = [
    'ລົດ', 'ການຂາຍ', 'ລູກຄ້າ', 'ຄຸນນະພາບ',
    'ການຕິດຕໍ່', 'ລາຍງານ', 'ລະບົບ'
  ];

  return (
    <aside className="w-64 h-screen bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-lg flex flex-col">
      {/* Logo / Title */}
      <div className="p-6 border-b border-blue-500">
        <h1 className="text-2xl font-bold tracking-wide">VTN Admin</h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menu.map(item => (
          <a
            key={item}
            href="#"
            className="block px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-500 text-sm text-blue-200">
        © 2025 VTN Motors
      </div>
    </aside>
  );
}

export default Sidebar;
