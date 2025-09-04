import React from 'react';
import './ContactManager.css';
function ContactManager() {
  return (
    <section>
      <h2 className="text-xl font-bold mb-4">📞 ການຕິດຕໍ່</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>ຕອບຄຳຖາມລູກຄ້າ</li>
        <li>ສົ່ງ promotion ໃຫ້ລູກຄ້າ</li>
        <li>ຕິດຕາມຫຼັງການຂາຍ</li>
      </ul>
    </section>
  );
}

export default ContactManager;
