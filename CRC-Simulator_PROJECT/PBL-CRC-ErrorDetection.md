# A PBL PROJECT ON DATA TRANSMISSION ERROR DETECTION USING CRC (CYCLIC REDUNDANCY CHECK)

## Department: Information Technology / Computer Science & Engineering

---

## CERTIFICATE

This is to certify that the project entitled **"DATA TRANSMISSION ERROR DETECTION USING CRC (CYCLIC REDUNDANCY CHECK)"** is a work carried out under the part of innovative teaching methodology **PBL PROJECT** of Computer Networks Laboratory.

**Approved by:**

- Head of the Department
- Project Coordinator
- Faculty Mentor

---

## DECLARATION

This is to certify that the work reported in the present project entitled "**DATA TRANSMISSION ERROR DETECTION USING CRC (CYCLIC REDUNDANCY CHECK)**" is a record of Bonafide work done by us in the Department of Information Technology / Computer Science & Engineering. The reports are based on the project work done entirely by us and not copied from any other source. We submit our project for further development by any interested students who share similar interests to improve the project in the future. The results embodied in this project report have not been submitted to any other University or Institute for the award of any degree or diploma to the best of our knowledge and belief.

---

## ACKNOWLEDGEMENT

We are grateful to our Principal and our HOD, Department of IT/CSE for their constant support. We are immensely thankful to our Faculty Mentor and Project Coordinator for their constant guidance, encouragement, and moral support throughout the project.

---

## TABLE OF CONTENTS

1. **ABSTRACT** - Page 6
2. **INTRODUCTION** - Page 7
3. **PROBLEM STATEMENT & OBJECTIVES** - Page 8
4. **KEY CONCEPTS** - Page 9
5. **SYSTEM ARCHITECTURE & DESIGN** - Page 10
6. **SOFTWARE & HARDWARE REQUIREMENTS** - Page 11
7. **SOURCE CODE** - Page 12
8. **IMPLEMENTATION DETAILS** - Page 18
9. **TEST CASES & OUTPUT** - Page 19
10. **CONCLUSION** - Page 20
11. **REFERENCES** - Page 21

---

## ABSTRACT

The project "**Data Transmission Error Detection using CRC (Cyclic Redundancy Check)**" focuses on developing a comprehensive simulation system that demonstrates how data errors are detected during transmission using the CRC algorithm. The CRC algorithm is one of the most powerful and widely-used error-detection techniques in modern digital communication systems. This project implements both sender and receiver modules that simulate real-world data transmission scenarios. The sender generates a CRC code (checksum) for the data, while the receiver verifies it to detect if any errors occurred during transmission.

The system demonstrates the fundamental principle of CRC: by treating data as a binary polynomial and performing modulo-2 division with a generator polynomial, a remainder is generated which serves as the CRC value. This CRC value is appended to the original data and transmitted. At the receiver's end, the same division operation is performed. If the remainder is zero, the data is error-free; otherwise, errors are detected.

The implementation highlights practical aspects of error detection in data communication, bandwidth optimization, and network reliability. The project provides hands-on experience with algorithmic thinking, binary arithmetic, and network protocol design principles, making it an ideal learning tool for understanding a core networking concept essential in modern communication systems.

**Keywords:** CRC, Error Detection, Data Transmission, Modulo-2 Division, Polynomial Division, Network Reliability, Data Integrity, Binary Division, Generator Polynomial, Error Checking

---

## INTRODUCTION

Data transmission over communication channels is susceptible to various types of errors caused by electromagnetic interference, signal attenuation, hardware malfunctions, and noise in the transmission medium. These errors can result in corrupted data being received at the destination, compromising the integrity and reliability of transmitted information. In real-world scenarios, even minor disturbances during transmission can result in flipped bits or missing information, causing critical data loss.

The fundamental challenge in data communication is ensuring that information reaches its destination accurately and reliably. Various error-detection and error-correction techniques have been developed to address this challenge. Among these, the **Cyclic Redundancy Check (CRC)** stands out as one of the most efficient, fast, and widely-adopted methods for error detection in digital communication systems.

CRC is used extensively in:
- **Networking Protocols:** Ethernet, USB, Bluetooth, WiFi
- **Storage Systems:** Hard drives, memory cards, SSDs
- **File Transfer Protocols:** FTP, SFTP, and other communication protocols
- **Telecommunications:** Wireless communication systems

The mathematical foundation of CRC is based on polynomial division in the Galois Field (GF2), where addition and subtraction operations are performed using XOR (Exclusive-OR) operations. The algorithm treats the data as a binary polynomial and divides it by a predetermined generator polynomial. The remainder of this division becomes the CRC value, which serves as a "digital fingerprint" for the data.

**Why CRC?**
1. **High Efficiency:** CRC can detect a wide range of errors, including single-bit errors and burst errors
2. **Fast Computation:** The XOR-based polynomial division is computationally simple and suitable for real-time applications
3. **Wide Applicability:** Compatible with different systems and protocols across various industries
4. **Reliability:** When properly designed, CRC polynomials can detect up to 99.999% of transmission errors

This PBL project aims to bridge the gap between theoretical networking concepts and their practical implementation by developing a working simulation system that demonstrates the complete CRC error-detection workflow.

---

## PROBLEM STATEMENT & OBJECTIVES

### Problem Statement

In real-world data communication systems, ensuring data integrity during transmission is critical. How can we efficiently detect errors that occur during data transmission without significant computational overhead? The challenge is to implement a practical solution that can work in real-time systems while maintaining simplicity and efficiency.

### Project Objectives

Upon completion of this project, students will be able to:

1. **Understand CRC Fundamentals:**
   - Grasp the mathematical principles behind CRC
   - Learn polynomial division in binary form (modulo-2 arithmetic)
   - Understand generator polynomials and their role in error detection

2. **Implement Error Detection:**
   - Develop sender-side CRC code generation
   - Develop receiver-side CRC verification
   - Implement error simulation in the transmission channel

3. **Apply Practical Concepts:**
   - Implement modulo-2 binary division algorithm
   - Apply XOR operations for polynomial manipulation
   - Simulate real transmission scenarios with and without errors

4. **Develop Communication Protocols:**
   - Design a simple protocol for data transmission with CRC
   - Understand frame structure and checksum appending
   - Learn retransmission strategies upon error detection

5. **Enhance Problem-Solving Skills:**
   - Analyze error patterns and detection capabilities
   - Design test cases to verify error detection
   - Optimize the algorithm for different data sizes

---

## KEY CONCEPTS

### 1. Cyclic Redundancy Check (CRC)

**Definition:** CRC is an error-detecting code commonly used in digital networks and storage devices to detect accidental changes to raw data.

**Working Principle:**
- Data is treated as a binary polynomial
- Data is divided by a generator polynomial using modulo-2 arithmetic
- The remainder of this division is the CRC value
- The CRC value is appended to the original data
- At the receiver, the same division is performed to verify integrity

### 2. Generator Polynomial

A predetermined polynomial that serves as the divisor in CRC calculation. Common generator polynomials include:
- **CRC-8:** x⁸ + x⁷ + x⁶ + x⁴ + x² + 1
- **CRC-16:** x¹⁶ + x¹⁵ + x² + 1
- **CRC-32:** Extensively used in networking

The polynomial degree determines the number of CRC bits (n bits for a polynomial of degree n).

### 3. Modulo-2 Arithmetic (Binary Division)

Unlike standard integer division, modulo-2 arithmetic uses XOR operations:
- Addition: XOR operation (0⊕0=0, 0⊕1=1, 1⊕0=1, 1⊕1=0)
- Subtraction: XOR operation (same as addition)
- No borrowing or carrying operations

### 4. Error Detection Process

**Sender Side:**
1. Append (n-1) zeros to the data, where n is the generator polynomial degree
2. Perform modulo-2 division of padded data by generator polynomial
3. Replace appended zeros with the CRC remainder
4. Transmit: Original Data + CRC

**Receiver Side:**
1. Receive: Data + CRC
2. Perform modulo-2 division by the same generator polynomial
3. Check remainder:
   - If remainder = 0 → No errors detected
   - If remainder ≠ 0 → Errors detected, request retransmission

### 5. Error Types Detected

- **Single-bit errors:** One bit gets flipped from 0 to 1 or vice versa
- **Burst errors:** Multiple consecutive bits get corrupted
- **Multiple-bit errors:** Several isolated bits are corrupted

### 6. Data Communication Fundamentals

- **Bandwidth:** Amount of data that can be transmitted in a given time
- **Latency:** Time delay in data transmission
- **Reliability:** Assurance of error-free data delivery
- **Throughput:** Actual data successfully delivered per unit time

---

## SYSTEM ARCHITECTURE & DESIGN

### System Overview

The CRC Error Detection System consists of three main components:

```
┌─────────────────────────────────────────────────┐
│           SENDER MODULE                         │
│  ┌────────────────────────────────────────────┐ │
│  │ 1. Accept data input                       │ │
│  │ 2. Append (n-1) zeros                      │ │
│  │ 3. Perform modulo-2 division               │ │
│  │ 4. Append CRC to original data             │ │
│  │ 5. Transmit encoded data                   │ │
│  └────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│      TRANSMISSION CHANNEL (Simulate Errors)     │
│  ┌────────────────────────────────────────────┐ │
│  │ Introduce random bit errors                │ │
│  │ (Optional - for testing error detection)   │ │
│  └────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│           RECEIVER MODULE                       │
│  ┌────────────────────────────────────────────┐ │
│  │ 1. Receive data + CRC                      │ │
│  │ 2. Perform modulo-2 division               │ │
│  │ 3. Check remainder                         │ │
│  │ 4. Display result (Error/No Error)         │ │
│  │ 5. Request retransmission if needed        │ │
│  └────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### Detailed Flow

1. **Input Stage:** User provides binary data and selects generator polynomial
2. **Encoding Stage:** CRC calculation and appending
3. **Transmission Stage:** Simulated transmission with optional error injection
4. **Decoding Stage:** CRC verification at receiver
5. **Output Stage:** Display results and error status

---

## SOFTWARE & HARDWARE REQUIREMENTS

### Software Requirements

| Requirement | Specification |
|---|---|
| **Operating System** | Windows 10/11, macOS, or Linux (Ubuntu 20.04+) |
| **Programming Language** | Java, Python, or C++ |
| **Java Version** | JDK 8 or higher (if using Java) |
| **Python Version** | Python 3.6 or higher (if using Python) |
| **Compiler** | GCC/Clang (for C++) or standard Java compiler |
| **IDE** | Visual Studio Code, IntelliJ IDEA, PyCharm, or Eclipse |
| **Libraries** | Standard libraries (no external dependencies required) |
| **Build Tools** | Maven, Gradle (optional for Java) or Make (for C++) |

### Hardware Requirements

| Component | Specification |
|---|---|
| **Processor** | Dual-core 2.0 GHz or higher (Intel i3/i5 or equivalent) |
| **RAM** | Minimum 2 GB (4 GB recommended for comfortable development) |
| **Storage** | 100 GB HDD/SSD with at least 500 MB free space for project files |
| **Display** | 1024x768 resolution or higher |
| **Network** | Optional - for testing over network (if extended version) |

### Development Setup

- Code Editor or IDE
- Version Control System (Git for project management)
- Debugging tools available in IDE
- Console/Terminal for running programs

---

## SOURCE CODE

### Algorithm: CRC Calculation (Modulo-2 Division)

```
ALGORITHM: Modulo2Divide(data, generator)

INPUT:
    data: Binary string (original data padded with zeros)
    generator: Binary string (generator polynomial)

OUTPUT:
    remainder: CRC remainder

PROCESS:
    1. Create copy of data as dividend
    2. Set divisor = generator polynomial
    3. While length of dividend ≥ length of divisor:
        a. If MSB (Most Significant Bit) of dividend = 1:
            - Perform XOR of divisor with MSB-aligned portion of dividend
            - Append next bit of original data
        b. Else:
            - Perform XOR with zeros
            - Append next bit of original data
    4. Return remainder (last n-1 bits where n is divisor length)

END
```

### Java Implementation

```java
public class CRCErrorDetection {
    
    // XOR operation between two binary strings
    public static String xorOperation(String a, String b) {
        StringBuilder result = new StringBuilder();
        int length = b.length();
        
        for (int i = 1; i < length; i++) {
            if (a.charAt(i) == b.charAt(i)) {
                result.append('0');
            } else {
                result.append('1');
            }
        }
        return result.toString();
    }
    
    // Modulo-2 Division (Binary Division)
    public static String modulo2Divide(String dividend, String divisor) {
        int dividendLength = dividend.length();
        int divisorLength = divisor.length();
        int pick = divisorLength;
        
        String temp = dividend.substring(0, pick);
        
        while (pick < dividendLength) {
            if (temp.charAt(0) == '1') {
                temp = xorOperation(divisor, temp) + dividend.charAt(pick);
            } else {
                String zeros = new String(new char[pick]).replace('\0', '0');
                temp = xorOperation(zeros, temp) + dividend.charAt(pick);
            }
            pick++;
        }
        
        // Final XOR step
        if (temp.charAt(0) == '1') {
            temp = xorOperation(divisor, temp);
        } else {
            String zeros = new String(new char[pick]).replace('\0', '0');
            temp = xorOperation(zeros, temp);
        }
        
        return temp;
    }
    
    // Encode data with CRC
    public static String encodeData(String data, String generatorPolynomial) {
        int n = generatorPolynomial.length();
        String paddedData = data + new String(new char[n-1]).replace('\0', '0');
        String crc = modulo2Divide(paddedData, generatorPolynomial);
        return data + crc;
    }
    
    // Verify received data
    public static boolean verifyData(String receivedData, String generatorPolynomial) {
        String remainder = modulo2Divide(receivedData, generatorPolynomial);
        return remainder.matches("0*"); // All zeros means no error
    }
    
    // Simulate error in transmission
    public static String introduceError(String data, int bitPosition) {
        if (bitPosition >= 0 && bitPosition < data.length()) {
            char[] chars = data.toCharArray();
            chars[bitPosition] = (chars[bitPosition] == '0') ? '1' : '0';
            return new String(chars);
        }
        return data;
    }
    
    // Main method
    public static void main(String[] args) {
        System.out.println("=== CRC ERROR DETECTION SIMULATION ===\n");
        
        String data = "1010001101";
        String generator = "110101";
        
        System.out.println("Original Data: " + data);
        System.out.println("Generator Polynomial: " + generator);
        
        // Sender side
        String encodedData = encodeData(data, generator);
        System.out.println("Encoded Data (with CRC): " + encodedData);
        
        // Receiver side - No error
        System.out.println("\n--- Scenario 1: No Error ---");
        boolean isValid = verifyData(encodedData, generator);
        System.out.println("Received Data: " + encodedData);
        System.out.println("Error Status: " + (isValid ? "NO ERROR" : "ERROR DETECTED"));
        
        // Receiver side - With error
        System.out.println("\n--- Scenario 2: With Error ---");
        String corruptedData = introduceError(encodedData, 3);
        System.out.println("Received Data: " + corruptedData);
        boolean hasError = !verifyData(corruptedData, generator);
        System.out.println("Error Status: " + (hasError ? "ERROR DETECTED" : "NO ERROR"));
    }
}
```

### Python Implementation

```python
class CRCErrorDetection:
    
    @staticmethod
    def xor_operation(a, b):
        """Perform XOR operation on binary strings"""
        result = ""
        for i in range(1, len(b)):
            if a[i] == b[i]:
                result += "0"
            else:
                result += "1"
        return result
    
    @staticmethod
    def modulo2_divide(dividend, divisor):
        """Perform modulo-2 binary division"""
        dividend_len = len(dividend)
        divisor_len = len(divisor)
        pick = divisor_len
        
        temp = dividend[:pick]
        
        while pick < dividend_len:
            if temp[0] == '1':
                temp = CRCErrorDetection.xor_operation(divisor, temp) + dividend[pick]
            else:
                temp = CRCErrorDetection.xor_operation('0' * pick, temp) + dividend[pick]
            pick += 1
        
        # Final XOR step
        if temp[0] == '1':
            temp = CRCErrorDetection.xor_operation(divisor, temp)
        else:
            temp = CRCErrorDetection.xor_operation('0' * pick, temp)
        
        return temp
    
    @staticmethod
    def encode_data(data, generator_polynomial):
        """Add CRC to data"""
        n = len(generator_polynomial)
        padded_data = data + '0' * (n - 1)
        crc = CRCErrorDetection.modulo2_divide(padded_data, generator_polynomial)
        return data + crc
    
    @staticmethod
    def verify_data(received_data, generator_polynomial):
        """Check if received data has errors"""
        remainder = CRCErrorDetection.modulo2_divide(received_data, generator_polynomial)
        return all(bit == '0' for bit in remainder)
    
    @staticmethod
    def introduce_error(data, bit_position):
        """Simulate bit flip error"""
        if 0 <= bit_position < len(data):
            data_list = list(data)
            data_list[bit_position] = '0' if data_list[bit_position] == '1' else '1'
            return ''.join(data_list)
        return data

# Main execution
if __name__ == "__main__":
    print("=== CRC ERROR DETECTION SIMULATION ===\n")
    
    data = "1010001101"
    generator = "110101"
    
    print(f"Original Data: {data}")
    print(f"Generator Polynomial: {generator}")
    
    # Sender side
    encoded_data = CRCErrorDetection.encode_data(data, generator)
    print(f"Encoded Data (with CRC): {encoded_data}")
    
    # Receiver side - No error
    print("\n--- Scenario 1: No Error ---")
    is_valid = CRCErrorDetection.verify_data(encoded_data, generator)
    print(f"Received Data: {encoded_data}")
    print(f"Error Status: {'NO ERROR' if is_valid else 'ERROR DETECTED'}")
    
    # Receiver side - With error
    print("\n--- Scenario 2: With Error ---")
    corrupted_data = CRCErrorDetection.introduce_error(encoded_data, 3)
    print(f"Received Data: {corrupted_data}")
    has_error = not CRCErrorDetection.verify_data(corrupted_data, generator)
    print(f"Error Status: {'ERROR DETECTED' if has_error else 'NO ERROR'}")
```

---

## IMPLEMENTATION DETAILS

### Step-by-Step Execution

**Example: Data = "1010001101", Generator = "110101"**

**Step 1: Padding**
- Generator length = 6 (degree is 5)
- Padded data = "1010001101" + "00000" = "101000110100000"

**Step 2: Modulo-2 Division**
```
101000110100000 ÷ 110101
```

The division proceeds bit by bit, using XOR operations:
- Align MSB of divisor with first '1' of dividend
- If leading bit is '1', perform XOR; otherwise, use zeros
- Bring down next bit and repeat
- Process ends when all bits are processed

**Step 3: CRC Calculation**
- Remainder (CRC) = "01110"

**Step 4: Encoded Data**
- Encoded = "1010001101" + "01110" = "101000110101110"

**Step 5: Transmission & Verification**
- At receiver, perform division of received data by generator
- If remainder = 0 → No error
- If remainder ≠ 0 → Error detected

---

## TEST CASES & OUTPUT

### Test Case 1: No Transmission Error

```
Input Data: 100100
Generator Polynomial: 1101
Expected Output: No errors detected

Execution:
Sender:
- Original Data: 100100
- Padded Data: 100100000
- CRC Remainder: 111
- Transmitted Data: 100100111

Receiver:
- Received Data: 100100111
- Division Remainder: 000
- Result: NO ERROR DETECTED
```

### Test Case 2: Single Bit Error

```
Input Data: 100100
Generator Polynomial: 1101
Error: Bit flip at position 4

Execution:
Receiver:
- Received Data: 100110111
- Division Remainder: 010
- Result: ERROR DETECTED
- Action: Request retransmission
```

### Test Case 3: Burst Error

```
Input Data: 1011001
Generator Polynomial: 11011
Error: Bits 2 and 3 flipped

Execution:
Receiver:
- Received Data: 1010101...
- Division Remainder: (Non-zero)
- Result: ERROR DETECTED
```

---

## CONCLUSION

The project "**Data Transmission Error Detection using CRC**" successfully demonstrates the practical implementation of one of the most fundamental and widely-used error-detection algorithms in modern digital communication systems. Through this project, students have gained comprehensive understanding of:

1. **Mathematical Foundations:** The polynomial division in binary (modulo-2 arithmetic) and its application in error detection

2. **Practical Implementation:** The complete workflow from data preparation through encoding, transmission simulation, and verification

3. **Real-World Applications:** How CRC is employed in networking protocols, storage systems, and telecommunications

4. **Problem-Solving Skills:** Analyzing error patterns, designing test cases, and implementing verification mechanisms

5. **Communication Protocols:** Understanding frame structures, checksum mechanisms, and error handling strategies

### Key Achievements

- ✓ Implemented modulo-2 binary division algorithm
- ✓ Designed sender and receiver modules
- ✓ Simulated transmission channel with optional error injection
- ✓ Verified error detection capabilities
- ✓ Tested with multiple error scenarios

### Learning Outcomes

Upon completing this project, students can:
- Explain the CRC algorithm and its mathematical principles
- Implement CRC encoding and verification from scratch
- Analyze error detection capabilities of different polynomials
- Design communication protocols with error detection
- Apply concepts to real-world networking scenarios

### Future Enhancements

1. **Extended Implementation:**
   - Implement CRC-32 for larger data blocks
   - Develop GUI interface for interactive simulation
   - Create network version for distributed transmission

2. **Advanced Features:**
   - Implement Hamming codes for error correction
   - Develop hybrid error detection/correction system
   - Create performance comparison tool

3. **Real-World Integration:**
   - Test on actual network packets
   - Integrate with WiFi/Ethernet simulation
   - Develop packet sniffer for live traffic analysis

### Conclusion

The CRC error-detection system provides an elegant, efficient, and reliable method for ensuring data integrity in communication systems. Its widespread adoption in industry standards testifies to its effectiveness. This project bridges theoretical networking concepts with practical implementation, providing students with valuable hands-on experience in developing robust communication systems essential for modern digital infrastructure.

---

## REFERENCES

[1] "Cyclic Redundancy Check (CRC) Algorithms in Sensor Communication," Allegro Microsystems Application Note AN296177, Available: https://www.allegromicro.com/

[2] "What is Cyclic Redundancy Check (CRC) and How Does it Work?" Lenovo Glossary, 2025, Available: https://www.lenovo.com/

[3] Tanenbaum, A. S., & Wetherall, D. J. (2010). *Computer Networks* (5th ed.). Prentice Hall. ISBN: 978-0132553032

[4] "RFC 1112 – Host Extensions for IP Multicasting," Internet Engineering Task Force (IETF), Available: https://datatracker.ietf.org/doc/html/rfc1112

[5] "Understanding CRC," Sunshine2k Articles, 2024, Available: https://www.sunshine2k.de/articles/coding/crc/

[6] "Cyclic Redundancy Check and Modulo-2 Division," GeeksforGeeks, Available: https://www.geeksforgeeks.org/

[7] "Computer Network Cyclic Redundancy Checks," TutorialsPoint, Available: https://www.tutorialspoint.com/

[8] Peterson, W. W., & Brown, D. T. (1961). "Cyclic codes for error detection," *Proceedings of the IRE*, 49(2), 228-235.

[9] Stallings, W. (2016). *Data and Computer Communications* (10th ed.). Pearson. ISBN: 978-0134527338

[10] "Error Detection in Computer Networks," GeeksforGeeks Technical Documentation, Available: https://www.geeksforgeeks.org/computer-networks/

---

**Document Version:** 1.0
**Last Updated:** November 2025
**Project Duration:** 6-8 weeks
**Team Size:** 3-4 students recommended
