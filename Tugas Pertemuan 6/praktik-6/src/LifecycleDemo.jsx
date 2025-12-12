import React, { useState, useEffect } from "react";

const LifecycleDemo = () => {
  // State untuk count dan isVisible
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Effect tanpa dependencies - run setelah setiap render
  useEffect(() => {
    console.log("Effect tanpa dependencies - dijalankan setelah setiap render");
  });

  // Effect dengan empty dependencies - run sekali setelah mount
  useEffect(() => {
    console.log("Component mounted - effect dengan []");
    return () => {
      console.log("Cleanup dari effect dengan [] - component akan unmount");
    };
  }, []);

  // Effect dengan dependency count - run ketika count berubah
  useEffect(() => {
    console.log(`Count berubah: ${count}`);
    document.title = `Count: ${count}`;
    return () => {
      console.log("Cleanup sebelum count effect dijalankan lagi");
    };
  }, [count]);

  // Effect dengan dependency isVisible
  useEffect(() => {
    console.log(`Visibility berubah: ${isVisible}`);
  }, [isVisible]);

  // Handler functions
  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const toggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <div className="lifecycle-demo">
      <h2>Demo Lifecycle dengan useEffect</h2>

      {/* Counter Section */}
      <div className="counter-section">
        <h3>Counter: {count}</h3>
        <button onClick={increment} className="btn btn-primary">
          Tambah Count
        </button>
      </div>

      {/* Visibility Section */}
      <div className="visibility-section">
        <button onClick={toggleVisibility} className="btn btn-secondary">
          {isVisible ? "Sembunyikan" : "Tampilkan"} Pesan
        </button>
        {isVisible && (
          <div className="message-box">
            <p>Pesan ini {isVisible ? "terlihat" : "tersembunyi"}</p>
            <p>Count saat ini: {count}</p>
          </div>
        )}
      </div>

      {/* Explanation Section */}
      <div className="explanation">
        <h4>
          Perhatikan Console Browser (F12) dan lihat console untuk melihat kapan
          effects dijalankan
        </h4>
      </div>
    </div>
  );
};

export default LifecycleDemo;
