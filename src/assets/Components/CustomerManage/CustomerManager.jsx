import React from 'react';
import './CustomerManager.css';
function CustomerManager() {
  return (
    <section>
      <h2 className="text-xl font-bold mb-4">👥 ຈັດການລູກຄ້າ</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="btn-blue">ບັນທຶກຂໍ້ມູນລູກຄ້າ</button>
        <button className="btn-yellow">ປະຫວັດການສອບຖາມ</button>
        <button className="btn-green">ນັດໝາຍດູລົດ</button>
      </div>
    </section>
  );
}

export default CustomerManager;
