import React from 'react';
import './VehicleManager.css';
function VehicleManager() {
  return (
    <section>
      <h2 className="text-xl font-bold mb-4">🚗 ຈັດການລົດ</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="btn-blue">ເພີ່ມລົດໃໝ່</button>
        <button className="btn-yellow">ແກ້ໄຂຂໍ້ມູນ</button>
        <button className="btn-red">ລຶບລົດທີ່ຂາຍແລ້ວ</button>
      </div>
    </section>
  );
}

export default VehicleManager;
