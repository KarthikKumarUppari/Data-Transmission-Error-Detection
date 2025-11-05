// Preset data
const presets = [
  {
    name: "Example 1: Basic",
    data: "100100",
    generator: "1101",
    description: "Simple 6-bit data with 4-bit generator"
  },
  {
    name: "Example 2: Medium",
    data: "1010001101",
    generator: "110101",
    description: "10-bit data with 6-bit generator"
  },
  {
    name: "Example 3: Burst Error",
    data: "11010011",
    generator: "1011",
    description: "8-bit data demonstrating burst error detection"
  }
];

// State management
let state = {
  originalData: "",
  generator: "",
  crcBits: "",
  encodedData: "",
  receivedData: "",
  errorType: "none",
  errorPositions: [],
  receiverRemainder: "",
  errorDetected: false
};

// Toggle educational content
function toggleEducational() {
  const content = document.getElementById('educationalContent');
  if (content.style.display === 'none') {
    content.style.display = 'block';
  } else {
    content.style.display = 'none';
  }
}

// Update generator input when dropdown changes
function updateGeneratorInput() {
  const select = document.getElementById('generatorSelect');
  const input = document.getElementById('generatorValue');
  
  if (select.value !== 'custom') {
    input.value = select.value;
  }
}

// Load preset example
function loadPreset(index) {
  const preset = presets[index];
  document.getElementById('binaryData').value = preset.data;
  document.getElementById('generatorValue').value = preset.generator;
  document.getElementById('generatorSelect').value = preset.generator;
}

// Validate binary input
function validateBinary(str) {
  return /^[01]+$/.test(str);
}

// XOR operation for two binary strings
function xor(a, b) {
  let result = '';
  for (let i = 0; i < b.length; i++) {
    result += a[i] === b[i] ? '0' : '1';
  }
  return result;
}

// Modulo-2 division
function mod2div(dividend, divisor) {
  const steps = [];
  let pick = divisor.length;
  let tmp = dividend.substring(0, pick);
  
  steps.push(`Initial dividend: ${dividend}`);
  steps.push(`Divisor: ${divisor}`);
  steps.push(`Pick first ${pick} bits: ${tmp}`);
  
  while (pick < dividend.length) {
    if (tmp[0] === '1') {
      tmp = xor(tmp, divisor) + dividend[pick];
      steps.push(`XOR with divisor: ${tmp.substring(0, tmp.length - 1)} + ${dividend[pick]}`);
    } else {
      tmp = xor(tmp, '0'.repeat(divisor.length)) + dividend[pick];
      steps.push(`Skip (leading 0): ${tmp.substring(0, tmp.length - 1)} + ${dividend[pick]}`);
    }
    pick++;
  }
  
  // Final XOR
  if (tmp[0] === '1') {
    tmp = xor(tmp, divisor);
    steps.push(`Final XOR: ${tmp}`);
  } else {
    tmp = xor(tmp, '0'.repeat(divisor.length));
    steps.push(`Final step: ${tmp}`);
  }
  
  // Remove leading zeros from remainder
  const remainder = tmp.substring(1);
  steps.push(`Remainder: ${remainder}`);
  
  return { remainder, steps };
}

// Encode CRC
function encodeCRC(data, generator) {
  const n = generator.length;
  const paddedData = data + '0'.repeat(n - 1);
  
  const result = mod2div(paddedData, generator);
  const crc = result.remainder;
  const encodedData = data + crc;
  
  return {
    paddedData,
    crc,
    encodedData,
    steps: result.steps
  };
}

// Display division steps
function displayDivisionSteps(steps, elementId) {
  const container = document.getElementById(elementId);
  container.innerHTML = '';
  
  steps.forEach((step, index) => {
    const stepDiv = document.createElement('div');
    stepDiv.className = 'division-step';
    stepDiv.textContent = `Step ${index + 1}: ${step}`;
    container.appendChild(stepDiv);
  });
}

// Start encoding
function startEncoding() {
  const dataInput = document.getElementById('binaryData').value.trim();
  const generatorInput = document.getElementById('generatorValue').value.trim();
  
  // Validate inputs
  if (!dataInput || !generatorInput) {
    alert('Please enter both binary data and generator polynomial!');
    return;
  }
  
  if (!validateBinary(dataInput)) {
    alert('Binary data must contain only 0s and 1s!');
    return;
  }
  
  if (!validateBinary(generatorInput)) {
    alert('Generator polynomial must contain only 0s and 1s!');
    return;
  }
  
  if (generatorInput.length > dataInput.length) {
    alert('Generator polynomial cannot be longer than the data!');
    return;
  }
  
  // Store state
  state.originalData = dataInput;
  state.generator = generatorInput;
  
  // Encode
  const result = encodeCRC(dataInput, generatorInput);
  state.crcBits = result.crc;
  state.encodedData = result.encodedData;
  
  // Display results
  document.getElementById('originalData').textContent = state.originalData;
  document.getElementById('paddingCount').textContent = generatorInput.length - 1;
  document.getElementById('paddedData').textContent = result.paddedData;
  document.getElementById('generatorDisplay').textContent = state.generator;
  displayDivisionSteps(result.steps, 'divisionSteps');
  document.getElementById('crcResult').textContent = state.crcBits;
  document.getElementById('encodedData').textContent = state.encodedData;
  
  // Show encoding section
  document.getElementById('encodingSection').style.display = 'block';
  document.getElementById('encodingSection').scrollIntoView({ behavior: 'smooth' });
}

// Proceed to transmission
function proceedToTransmission() {
  document.getElementById('readyData').textContent = state.encodedData;
  document.getElementById('transmissionSection').style.display = 'block';
  document.getElementById('transmissionSection').scrollIntoView({ behavior: 'smooth' });
}

// Transmit data with optional error injection
function transmitData() {
  const errorType = document.querySelector('input[name="errorType"]:checked').value;
  state.errorType = errorType;
  state.errorPositions = [];
  
  let transmittedData = state.encodedData;
  let errorMessage = '';
  
  if (errorType === 'single') {
    // Introduce single bit error
    const position = Math.floor(Math.random() * transmittedData.length);
    state.errorPositions.push(position);
    const dataArray = transmittedData.split('');
    dataArray[position] = dataArray[position] === '0' ? '1' : '0';
    transmittedData = dataArray.join('');
    errorMessage = `Single bit error introduced at position ${position}`;
  } else if (errorType === 'burst') {
    // Introduce burst error (2-3 consecutive bits)
    const burstLength = Math.floor(Math.random() * 2) + 2; // 2 or 3 bits
    const startPosition = Math.floor(Math.random() * (transmittedData.length - burstLength));
    const dataArray = transmittedData.split('');
    
    for (let i = 0; i < burstLength; i++) {
      const pos = startPosition + i;
      state.errorPositions.push(pos);
      dataArray[pos] = dataArray[pos] === '0' ? '1' : '0';
    }
    
    transmittedData = dataArray.join('');
    errorMessage = `Burst error introduced at positions ${startPosition} to ${startPosition + burstLength - 1}`;
  } else {
    errorMessage = 'No error - clean transmission';
  }
  
  state.receivedData = transmittedData;
  
  // Display received data
  document.getElementById('receivedData').textContent = state.receivedData;
  
  const errorIndicator = document.getElementById('errorIndicator');
  if (errorType === 'none') {
    errorIndicator.className = 'error-indicator no-error';
    errorIndicator.textContent = '✓ ' + errorMessage;
  } else {
    errorIndicator.className = 'error-indicator has-error';
    errorIndicator.textContent = '⚠ ' + errorMessage;
  }
  
  document.getElementById('transmittedDataSection').style.display = 'block';
  document.getElementById('decodeBtn').style.display = 'block';
}

// Start decoding and error detection
function startDecoding() {
  // Perform modulo-2 division at receiver
  const result = mod2div(state.receivedData, state.generator);
  state.receiverRemainder = result.remainder;
  
  // Check if remainder is all zeros
  state.errorDetected = state.receiverRemainder !== '0'.repeat(state.receiverRemainder.length);
  
  // Display results
  document.getElementById('receiverData').textContent = state.receivedData;
  document.getElementById('receiverGenerator').textContent = state.generator;
  displayDivisionSteps(result.steps, 'receiverDivisionSteps');
  document.getElementById('receiverRemainder').textContent = state.receiverRemainder;
  
  // Display error detection result
  const resultDiv = document.getElementById('errorDetectionResult');
  if (state.errorDetected) {
    resultDiv.className = 'error-detection-result error-detected';
    resultDiv.innerHTML = `
      <div>❌ ERROR DETECTED</div>
      <div style="font-size: var(--font-size-base); margin-top: var(--space-12); font-weight: normal;">
        Remainder: ${state.receiverRemainder} (Non-zero)<br>
        <strong>Action Required:</strong> Request retransmission of data
      </div>
    `;
  } else {
    resultDiv.className = 'error-detection-result no-error-detected';
    resultDiv.innerHTML = `
      <div>✅ NO ERROR DETECTED</div>
      <div style="font-size: var(--font-size-base); margin-top: var(--space-12); font-weight: normal;">
        Remainder: ${state.receiverRemainder} (All zeros)<br>
        <strong>Status:</strong> Data received successfully
      </div>
    `;
  }
  
  // Show decoding section
  document.getElementById('decodingSection').style.display = 'block';
  document.getElementById('decodingSection').scrollIntoView({ behavior: 'smooth' });
}

// Show summary
function showSummary() {
  // Populate summary cards
  document.getElementById('summaryOriginal').textContent = state.originalData;
  document.getElementById('summaryGenerator').textContent = state.generator;
  document.getElementById('summaryCRC').textContent = state.crcBits;
  document.getElementById('summaryEncoded').textContent = state.encodedData;
  document.getElementById('summaryReceived').textContent = state.receivedData;
  
  const statusElement = document.getElementById('summaryStatus');
  if (state.errorDetected) {
    statusElement.innerHTML = '<span style="color: var(--color-error); font-weight: bold;">❌ ERROR DETECTED</span>';
  } else {
    statusElement.innerHTML = '<span style="color: var(--color-success); font-weight: bold;">✅ NO ERROR</span>';
  }
  
  // Populate statistics
  document.getElementById('statDataLength').textContent = state.originalData.length + ' bits';
  document.getElementById('statCRCBits').textContent = state.crcBits.length + ' bits';
  document.getElementById('statFrameLength').textContent = state.encodedData.length + ' bits';
  
  let errorTypeText = 'None';
  if (state.errorType === 'single') errorTypeText = 'Single Bit Error';
  if (state.errorType === 'burst') errorTypeText = 'Burst Error';
  document.getElementById('statErrorType').textContent = errorTypeText;
  
  // Show summary section
  document.getElementById('summarySection').style.display = 'block';
  document.getElementById('summarySection').scrollIntoView({ behavior: 'smooth' });
}

// Reset simulation
function resetSimulation() {
  // Reset state
  state = {
    originalData: "",
    generator: "",
    crcBits: "",
    encodedData: "",
    receivedData: "",
    errorType: "none",
    errorPositions: [],
    receiverRemainder: "",
    errorDetected: false
  };
  
  // Hide all sections except input
  document.getElementById('encodingSection').style.display = 'none';
  document.getElementById('transmissionSection').style.display = 'none';
  document.getElementById('decodingSection').style.display = 'none';
  document.getElementById('summarySection').style.display = 'none';
  document.getElementById('transmittedDataSection').style.display = 'none';
  document.getElementById('decodeBtn').style.display = 'none';
  
  // Reset form
  document.getElementById('binaryData').value = '100100';
  document.getElementById('generatorValue').value = '1101';
  document.getElementById('generatorSelect').value = '1101';
  document.querySelector('input[name="errorType"][value="none"]').checked = true;
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
  console.log('CRC Error Detection Simulator loaded successfully!');
});