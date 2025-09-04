// import React from 'react';
import Sidebar from './assets/Components/Sidebar/Sidebar';
import Header from './assets/Components/Header/Header';
import VehicleManager from './assets/Components/VehicleManage/VehicleManager';
import SalesManager from './assets/Components/SalesManage/SalesManager';
import CustomerManager from './assets/Components/CustomerManage/CustomerManager';
import QualityControl from './assets/Components/QualityControl/QualityControl';
import ContactManager from './assets/Components/ContactManager/ContactManager';
// import Reports from './assets/Components/Reportss/Reports';
import SystemMaintenance from './assets/Components/SystemMaintenance/SystemMaintenance';
function AdminDashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-6 overflow-y-auto space-y-10">
          <VehicleManager />
          <SalesManager />
          <CustomerManager />
          <QualityControl />
          <ContactManager />
           {/* <Reports /> */}
          <SystemMaintenance /> 
        </main>
      </div>
    </div>
  );
  // i love code
  // i no git
  // love2
}

export default AdminDashboard;
