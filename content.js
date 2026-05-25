function runOCR(imageBytes) {
  // We specify workerBlobURL: false so Tesseract runs within the allowed webpage sandbox context
  Tesseract.recognize(
    imageBytes, 
    'eng', 
    { 
      workerBlobURL: false, 
      logger: m => console.log(m) 
    }
  )
  .then(({ data: { text } }) => {
    const resultText = text.trim();
    
    if (!resultText) {
      showNotification("No readable text found in that crop box!", true);
      return;
    }
    
    copyToClipboard(resultText);
  })
  .catch(err => {
    console.error("OCR Generation Error:", err);
    showNotification("OCR processing failed.", true);
  });
}

function copyToClipboard(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  // Keep it hidden from view while manipulating DOM
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);

  showNotification(`📋 Text copied to clipboard!`, false);
}