# 🔐 Polynomial Root Solver

A React application that solves polynomial roots and finds the secret coefficient C using Lagrange interpolation.

## 🎯 Problem Description

Given a set of polynomial roots in different bases, find the secret coefficient C (constant term) of the polynomial.

### Input Format
```json
{
  "keys": {
    "n": 4,        // Number of roots provided
    "k": 3         // Minimum roots required (k = m + 1, where m is polynomial degree)
  },
  "1": {
    "base": "10",  // Base of the encoded value
    "value": "4"   // Encoded value in the given base
  },
  "2": {
    "base": "2",
    "value": "111"
  }
  // ... more roots
}
```

### Root Format
Each root represents a point (x, y) where:
- **x**: The key of the object (1, 2, 3, ...)
- **y**: Decoded value from the given base

Example: `"2": {"base": "2", "value": "111"}`
- x = 2
- y = 111 (base 2) = 7 (decimal)
- Point: (2, 7)

## 🚀 How to Run

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📋 Features

### 1. **Input Parsing**
- Reads JSON input from text area
- Validates JSON format
- Extracts n (number of roots) and k (minimum required)

### 2. **Base Decoding**
Supports multiple bases:
- **Binary (2)**: 0, 1
- **Ternary (3)**: 0, 1, 2
- **Quaternary (4)**: 0, 1, 2, 3
- **Base 6**: 0, 1, 2, 3, 4, 5
- **Base 7**: 0, 1, 2, 3, 4, 5, 6
- **Octal (8)**: 0, 1, 2, 3, 4, 5, 6, 7
- **Decimal (10)**: 0-9
- **Duodecimal (12)**: 0-9, a, b
- **Base 15**: 0-9, a-e
- **Hexadecimal (16)**: 0-9, a-f

### 3. **Polynomial Solving**
- Uses Lagrange interpolation to find the constant term
- Handles polynomials of any degree
- Requires at least k roots (k = m + 1)

### 4. **Step-by-Step Processing**
- Shows current processing step
- Displays decoded roots
- Provides verification instructions

## 🔍 How It Works

### Step 1: Parse Input
```javascript
const data = JSON.parse(testCase);
const { keys, ...roots } = data;
const n = keys.n;  // Number of roots
const k = keys.k;  // Minimum required
```

### Step 2: Decode Y Values
```javascript
const decodeValue = (value, base) => {
  return parseInt(value, parseInt(base));
};
```

### Step 3: Solve Polynomial
```javascript
// Using Lagrange interpolation
let constantTerm = 0;
for (let i = 0; i < n; i++) {
  let product = 1;
  for (let j = 0; j < n; j++) {
    if (i !== j) {
      product *= roots[j].x / (roots[j].x - roots[i].x);
    }
  }
  constantTerm += roots[i].y * product;
}
return Math.round(constantTerm);
```

### Step 4: Verify Solution
- Check if we have enough roots (≥ k)
- The secret C is the constant term
- Can be verified manually using any k roots

## 📊 Test Cases

### Test Case 1 (Sample)
```json
{
  "keys": {"n": 4, "k": 3},
  "1": {"base": "10", "value": "4"},
  "2": {"base": "2", "value": "111"},
  "3": {"base": "10", "value": "12"},
  "6": {"base": "4", "value": "213"}
}
```

**Expected Output:**
- Decoded roots: (1,4), (2,7), (3,12), (6,39)
- Polynomial degree: 2 (k-1)
- Secret C: [calculated value]

### Test Case 2 (Complex)
```json
{
  "keys": {"n": 10, "k": 7},
  "1": {"base": "6", "value": "13444211440455345511"},
  "2": {"base": "15", "value": "aed7015a346d63"},
  // ... more roots
}
```

## 🧮 Mathematical Background

### Lagrange Interpolation
For a polynomial of degree m, given m+1 points (x₁,y₁), (x₂,y₂), ..., (xₘ₊₁,yₘ₊₁):

The polynomial can be written as:
```
P(x) = Σ(yᵢ × Lᵢ(x))
```

Where Lᵢ(x) is the Lagrange basis polynomial:
```
Lᵢ(x) = Π((x - xⱼ) / (xᵢ - xⱼ)) for j ≠ i
```

The constant term C = P(0) is the secret we're looking for.

## ✅ Verification

To manually verify the solution:
1. Take any k roots from the decoded values
2. Plug them into the polynomial equation
3. Solve for the coefficients
4. The constant term should match our calculated C

## 🛠️ Error Handling

The application includes comprehensive error handling:
- **JSON Parsing Errors**: Invalid JSON format
- **Missing Data**: Missing required keys or root data
- **Base Conversion Errors**: Unsupported bases or invalid values
- **Insufficient Roots**: Not enough roots to solve the polynomial

## 🎨 UI Features

- **Modern Design**: Clean, responsive interface
- **Step-by-Step Progress**: Visual feedback during processing
- **Sample Data**: Pre-loaded test cases for quick testing
- **Detailed Results**: Comprehensive output with verification steps
- **Error Display**: Clear error messages with suggestions

## 🔧 Technical Details

- **Framework**: React 18
- **Language**: JavaScript (ES6+)
- **Styling**: CSS with modern design principles
- **Algorithm**: Lagrange interpolation for polynomial reconstruction
- **Base Support**: 10 different number bases
- **Error Handling**: Try-catch blocks with user-friendly messages

## 📝 Usage Instructions

1. **Load a Test Case**: Click "Load Sample Test Case" or "Load Second Test Case"
2. **Or Enter Custom Data**: Paste your JSON in the text area
3. **Click "Solve Polynomial"**: Process the input and find the secret
4. **Review Results**: Check the decoded roots and calculated secret C
5. **Verify Manually**: Use the verification steps to confirm the result

## 🎓 Learning Points

- **Number Base Conversion**: Understanding different number systems
- **Polynomial Interpolation**: Lagrange method for curve fitting
- **Error Handling**: Robust input validation and user feedback
- **React State Management**: Managing complex application state
- **Mathematical Algorithms**: Implementing mathematical concepts in code

## 🚀 Future Enhancements

- **Visual Polynomial Plot**: Graph the polynomial function
- **Multiple Algorithms**: Support for different solving methods
- **Export Results**: Save results to file
- **Performance Optimization**: Handle larger datasets efficiently
- **Unit Tests**: Comprehensive testing suite

---

**Happy Solving! 🎉**
