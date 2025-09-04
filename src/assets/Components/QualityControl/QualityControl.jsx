import React from 'react';
import './QualityControl.css';
function QualityControl() {
  return (
    <section>
      <h2 className="text-xl font-bold mb-4">🛠️ ການຄວບຄຸມຄຸນນະພາບ</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>ກວດສອບຂໍ້ມູນກ່ອນລົງປະກາດ</li>
        <li>ປັບຮູບພາບໃຫ້ມືອາຊີບ</li>
        <li>ກວດລາຄາໃຫ້ສອດຄ່ອງຕະຫຼາດ</li>
      </ul>
    </section>
  );
}

export default QualityControl;
