import * as React from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

import { useRef } from "react";
import xor_Encrypt from "./Xor-Encrypt";
import xorDecrypt from "./Xor-Decrypt";
import randomstring from "./random";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Box from "@mui/material/Box";
import Input from "@mui/material/Input";

function App() {
  const [value, setValue] = React.useState('one');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const inputStringRef = useRef(null);
  const keyRef = useRef(null);
  const outputRef = useRef(null);

  const inputStringRef2 = useRef(null);
  const keyRef2 = useRef(null);
  const outputRef2 = useRef(null);


  return (
  <main className="container">
    <Box 
      autoComplete="off"
      component="form"
      noValidate
      sx={{ width: '100%' }}
    >
      <h1>XOR Tool</h1>
      <Tabs 
        value={value}
        onChange={handleChange}
        textColor="primary"
        indicatorColor="secondary"
        aria-label="secondary tabs example"
        selectionFollowsFocus
        centered
      >
        <Tab value="one" label="Encrypt" />
        <Tab value="two" label="Decrypt" />
        <Tab value="three" label="About" disabled/>
      </Tabs>

      {value === 'one' && (
        <div className="encrypt">
          <h2>Encrypt</h2>
          <Input
            inputRef={inputStringRef}
            placeholder="Enter string to encrypt"
            fullWidth
            margin="normal"
          />
          <p align="left">Key:</p>
          <Input
            inputRef={keyRef}
            placeholder="Enter key"
            fullWidth
            margin="dense"
            defaultValue={randomstring(16)}
          />
          
          <button 
            type="button"
          onClick={() => {
            const inputString = inputStringRef.current.value;
            const key = keyRef.current.value;
            const encrypted = xor_Encrypt(inputString, key);
            outputRef.current.value = encrypted;
          }}>Encrypt</button>
          
          <Input
            inputRef={outputRef}
            placeholder="Encrypted output will appear here"
            multiline
            readOnly
            fullWidth
          />
        </div>
      )}

      {value === 'two' && (
        <div className="decrypt">
          <h2>Decrypt</h2>
          <Input
            inputRef={inputStringRef2}
            placeholder="Enter string to decrypt"
            fullWidth
          />
          <Input
            inputRef={keyRef2}
            placeholder="Enter key"
            fullWidth
          />
          
          <button 
            type="button"
            onClick={() => {
              const inputString = inputStringRef2.current.value;
              const key = keyRef2.current.value;
              const decrypted = xorDecrypt(inputString, key);
              outputRef2.current.value = decrypted;
            }}
          >
            Decrypt
          </button>
          
          <Input
            inputRef={outputRef2}
            placeholder="Decrypted output will appear here"
            multiline
            readOnly
            fullWidth
          />
        </div>
      )}

      {value === 'three' && (
        <div className="about">
          <h2>About</h2>
        </div>
      )}
    </Box>
  </main>
  );
}

export default App;
