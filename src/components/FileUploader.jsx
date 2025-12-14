import React, { useState } from "react";

const FileUploader = () => {
  const [file, setFile] = useState("");

  console.log("file", file);

  function onChangeHandler(e) {
    console.log(e.target.files[0]);
    const files = Array.from(e.target.files);
    const url = files.map((i) => {
      return URL.createObjectURL(i);
    });
    // const url = URL.createObjectURL(e.target.files[0]);
    setFile(url);
  }

  return (
    <div>
      fileUploader
      <div>
        <input type="file" onChange={onChangeHandler} multiple />
      </div>
      {file.length > 0 &&
        file.map((b) => (
          <div>
            <img src={b} />
          </div>
        ))}
    </div>
  );
};

export default FileUploader;
