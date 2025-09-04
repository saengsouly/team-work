import React from 'react';
import './SalesManager.css';

function SalesManager() {
  return (
    <section>
      <h2 className="text-xl font-bold mb-4">💰 ຈັດການການຂາຍ</h2>
      <div className="grid">
        <button className="btn-blue">ບັນທຶກການຂາຍ</button>
        <button className="btn-yellow">ຕິດຕາມການຈ່າຍເງິນ</button>
        <button className="btn-green">ສ້າງໃບຮັບເງິນ</button>
      </div>
    </section>
  );
}

export default SalesManager;

