function xor_Encrypt(inputString, key) {
  let encrypted_Hex = "";
  
  for (let i = 0; i < inputString.length; i++) {
    const plain_string = inputString.charCodeAt(i);
    const key_Char = key.charCodeAt(i % key.length);
    
    const xor_Result = plain_string ^ key_Char; // Perform XOR operation
    // Convert the XOR result to a two-digit hexadecimal string
    // Pad with '0' if it's a single digit (e.g., 5 -> "05")
    let hex = xor_Result.toString(16);
    if (hex.length < 2) {
      hex = "0" + hex;
    }
    
    encrypted_Hex += hex;
  }
  return encrypted_Hex;
}

export default xor_Encrypt;