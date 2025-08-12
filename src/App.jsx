import { useState, useEffect } from "react";
import "./App.css";
import SelectHskLevel from "./assets/components/SelectHskLevel";

function App() {
  const [selectedLevel, setSelectedLevel] = useState("1");

  const handleLevelChange = (e) => {
    setSelectedLevel(e.target.value);
  };
  const [hskData, setHskData] = useState({});
  useEffect(() => {
    async function fetchData(level) {
      const response = await fetch(
        `https://raw.githubusercontent.com/drkameleon/complete-hsk-vocabulary/main/wordlists/inclusive/new/${level}.json`
      );
      const result = await response.json();
      setHskData[result];
      console.log(result);
    }
    fetchData(selectedLevel);
  }, [selectedLevel]);

  return (
    <>
      <h1>HSK Vocabulary Practice</h1>
      <SelectHskLevel
        id="hskLevel"
        value={selectedLevel}
        onChange={handleLevelChange}
      ></SelectHskLevel>
      <button onclick="loadWord()">Load Word</button>
      <button onclick="playSample()">Phát mẫu</button>
      <div>
        <p>
          Target: <span id="targetHanzi"></span>
        </p>
        <p>
          Pīnyīn: <span id="pinyin"></span>
        </p>
        <p>
          Definition: <span id="definition"></span>
        </p>
        <p>
          You said: <span id="userSaid"></span>
        </p>
        <p>
          Score: <span id="score"></span>
        </p>
      </div>
      <button onclick="startRecording()">Ghi âm</button>
      <button onclick="stopRecording()">Dừng và kiểm tra</button>
    </>
  );
}

export default App;
