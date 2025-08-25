import React, { useState } from 'react';
import './App.css';

function App() {
  const [testCase, setTestCase] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  // Function to decode a value from a given base
  const decodeValue = (value, base) => {
    try {
      if (base === '16') return parseInt(value, 16);
      if (base === '10') return parseInt(value, 10);
      if (base === '2') return parseInt(value, 2);
      if (base === '3') return parseInt(value, 3);
      if (base === '4') return parseInt(value, 4);
      if (base === '6') return parseInt(value, 6);
      if (base === '7') return parseInt(value, 7);
      if (base === '8') return parseInt(value, 8);
      if (base === '12') return parseInt(value, 12);
      if (base === '15') return parseInt(value, 15);
      throw new Error(`Unsupported base: ${base}`);
    } catch (err) {
      throw new Error(`Error decoding value "${value}" in base ${base}: ${err.message}`);
    }
  };

  // Function to solve polynomial using Lagrange interpolation
  const solvePolynomial = (roots) => {
    try {
      const n = roots.length;
      if (n === 0) throw new Error('No roots provided');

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
    } catch (err) {
      throw new Error(`Error solving polynomial: ${err.message}`);
    }
  };

  // Function to process the test case
  const processTestCase = () => {
    try {
      setError('');
      setResult(null);
      setCurrentStep(0);

      // Step 1: Parse JSON
      setCurrentStep(1);
      let data;
      try {
        data = JSON.parse(testCase);
      } catch (err) {
        throw new Error(`Invalid JSON format: ${err.message}`);
      }

      // Step 2: Extract keys
      setCurrentStep(2);
      const { keys, ...roots } = data;
      if (!keys || !keys.n || !keys.k) {
        throw new Error('Missing required keys: n and k');
      }

      const n = keys.n;
      const k = keys.k;

      // Step 3: Decode Y values
      setCurrentStep(3);
      const decodedRoots = [];
      
      for (let i = 1; i <= n; i++) {
        const root = roots[i];
        if (!root || !root.base || !root.value) {
          throw new Error(`Missing data for root ${i}`);
        }

        const x = i;
        const y = decodeValue(root.value, root.base);
        
        decodedRoots.push({
          x: x,
          y: y,
          originalValue: root.value,
          base: root.base
        });
      }

      // Step 4: Solve polynomial
      setCurrentStep(4);
      const secretC = solvePolynomial(decodedRoots);

      // Step 5: Verify with k roots
      setCurrentStep(5);
      if (decodedRoots.length < k) {
        throw new Error(`Not enough roots. Need at least ${k} roots, but only have ${decodedRoots.length}`);
      }

      setResult({
        n: n,
        k: k,
        decodedRoots: decodedRoots,
        secretC: secretC,
        polynomialDegree: k - 1
      });

    } catch (err) {
      setError(err.message);
      setCurrentStep(0);
    }
  };

  // Function to load sample test case
  const loadSampleTestCase = () => {
    const sample = `{
  "keys": {
    "n": 4,
    "k": 3
  },
  "1": {
    "base": "10",
    "value": "4"
  },
  "2": {
    "base": "2",
    "value": "111"
  },
  "3": {
    "base": "10",
    "value": "12"
  },
  "4": {
    "base": "4",
    "value": "213"
  }
}`;
    setTestCase(sample);
  };

  // Function to load second test case
  const loadSecondTestCase = () => {
    const second = `{
  "keys": {
    "n": 10,
    "k": 7
  },
  "1": {
    "base": "6",
    "value": "13444211440455345511"
  },
  "2": {
    "base": "15",
    "value": "aed7015a346d63"
  },
  "3": {
    "base": "15",
    "value": "6aeeb69631c227c"
  },
  "4": {
    "base": "16",
    "value": "e1b5e05623d881f"
  },
  "5": {
    "base": "8",
    "value": "316034514573652620673"
  },
  "6": {
    "base": "3",
    "value": "2122212201122002221120200210011020220200"
  },
  "7": {
    "base": "3",
    "value": "20120221122211000100210021102001201112121"
  },
  "8": {
    "base": "6",
    "value": "20220554335330240002224253"
  },
  "9": {
    "base": "12",
    "value": "45153788322a1255483"
  },
  "10": {
    "base": "7",
    "value": "1101613130313526312514143"
  }
}`;
    setTestCase(second);
  };

  const steps = [
    "Ready to start",
    "Parsing JSON input",
    "Extracting keys (n and k)",
    "Decoding Y values from different bases",
    "Solving polynomial using Lagrange interpolation",
    "Verifying minimum required roots (k)",
    "Complete!"
  ];

  return (
    <div className="container">
      <div className="header">
        <h1>🔐 Polynomial Root Solver</h1>
        <p>Find the secret coefficient C using polynomial roots</p>
      </div>

      <div className="card">
        <h2>Input Test Case</h2>
        <div className="input-group">
          <label htmlFor="testCase">Enter JSON Test Case:</label>
          <textarea
            id="testCase"
            value={testCase}
            onChange={(e) => setTestCase(e.target.value)}
            placeholder="Paste your JSON test case here..."
            rows="15"
          />
        </div>
        
        <div>
          <button className="btn" onClick={loadSampleTestCase}>
            Load Sample Test Case
          </button>
          <button className="btn btn-secondary" onClick={loadSecondTestCase}>
            Load Second Test Case
          </button>
          <button className="btn" onClick={processTestCase}>
            Solve Polynomial
          </button>
        </div>
      </div>

      {currentStep > 0 && (
        <div className="card">
          <h2>Processing Steps</h2>
          <div className="step">
            <h3>Current Step: {steps[currentStep]}</h3>
            <p>Step {currentStep} of {steps.length - 1}</p>
          </div>
        </div>
      )}

      {error && (
        <div className="error">
          <h3>❌ Error</h3>
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="card">
          <h2>✅ Solution Results</h2>
          
          <div className="result">
            <h3>Problem Summary</h3>
            <p><strong>Number of roots (n):</strong> {result.n}</p>
            <p><strong>Minimum required roots (k):</strong> {result.k}</p>
            <p><strong>Polynomial degree:</strong> {result.polynomialDegree}</p>
            <p><strong>Secret coefficient C:</strong> <span className="decoded-value">{result.secretC}</span></p>
          </div>

          <div className="result">
            <h3>Decoded Roots</h3>
            {result.decodedRoots.map((root, index) => (
              <div key={index} className="root-item">
                <p><strong>Root {root.x}:</strong></p>
                <p>Original value: {root.originalValue} (base {root.base})</p>
                <p>Decoded value: <span className="decoded-value">{root.y}</span></p>
                <p>Point: ({root.x}, {root.y})</p>
              </div>
            ))}
          </div>

          <div className="result">
            <h3>How to Verify Manually</h3>
            <p>1. The polynomial has degree {result.polynomialDegree}</p>
            <p>2. We have {result.n} roots, which is more than the minimum required {result.k}</p>
            <p>3. The secret C = {result.secretC} is the constant term</p>
            <p>4. You can verify by plugging any {result.k} roots into the polynomial</p>
          </div>
        </div>
      )}

      <div className="card">
        <h2>📚 How It Works</h2>
        
        <div className="step">
          <h3>Step 1: Parse Input</h3>
          <p>Read the JSON input containing n roots and k minimum required roots.</p>
        </div>

        <div className="step">
          <h3>Step 2: Decode Y Values</h3>
          <p>Convert each Y value from its given base (2, 3, 4, 6, 7, 8, 10, 12, 15, 16) to decimal.</p>
          <p>Example: "111" in base 2 = 7 in decimal</p>
        </div>

        <div className="step">
          <h3>Step 3: Solve Polynomial</h3>
          <p>Use Lagrange interpolation to find the constant term C.</p>
          <p>For a polynomial of degree m, we need m+1 points (k = m+1).</p>
        </div>

        <div className="step">
          <h3>Step 4: Verify Solution</h3>
          <p>Ensure we have enough roots (≥ k) to uniquely determine the polynomial.</p>
          <p>The secret C is the constant term of the polynomial.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
