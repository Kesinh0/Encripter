function xorDecrypt(hexInput, key) {
    let decrypted_String = '';
    // Step 1: Convert hexInput string into an array
    const bytes = [];
    
    // Iterate through the hex string two characters at a time
    for (let i = 0; i < hexInput.length; i += 2) {
        // Take a two-character hex substring (e.g., "AB")
        const hexa_Byte = hexInput.slice(i, i + 2);
        // Convert hex substring to an integer (e.g., "AB" -> 171)
        bytes.push(parseInt(hexa_Byte, 16));
    }
    
    // Step 2: XOR each byte with the key and convert back to character
    for (let i = 0; i < bytes.length; i++) {
        const byte_Value = bytes[i];
        const key_Char = key.charCodeAt(i % key.length);
        const xor_Result = byte_Value ^ key_Char; // Perform XOR operation
        // Convert the XOR result back to a character
        decrypted_String += String.fromCharCode(xor_Result);
    }
    
    return decrypted_String;
}
export default xorDecrypt;