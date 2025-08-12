import React from "react";

const hskLevels = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

const SelectHskLevel = ({ id, value, onChange }) => {
  return (
    <select id={id} value={value} onChange={onChange}>
      {hskLevels.map((item) => (
        <option key={item} value={item}>
          HSK {item}
        </option>
      ))}
    </select>
  );
};

export default SelectHskLevel;
