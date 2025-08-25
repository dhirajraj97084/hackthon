// Simple test file to demonstrate polynomial solving
// This can be run with Node.js to test the core logic

// Function to decode a value from a given base
function decodeValue(value, base) {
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
}

// Function to solve polynomial using Lagrange interpolation
function solvePolynomial(roots) {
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
}

// Test Case 1: Sample
console.log("=== Test Case 1: Sample ===");
const testCase1 = {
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
};

try {
    const { keys, ...roots } = testCase1;
    const n = keys.n;
    const k = keys.k;
    
    console.log(`n = ${n}, k = ${k}`);
    
    const decodedRoots = [];
    for (let i = 1; i <= n; i++) {
        const root = roots[i];
        const x = i;
        const y = decodeValue(root.value, root.base);
        
        decodedRoots.push({ x, y, originalValue: root.value, base: root.base });
        console.log(`Root ${x}: ${root.value} (base ${root.base}) = ${y}`);
    }
    
    const secretC = solvePolynomial(decodedRoots);
    console.log(`\nSecret coefficient C = ${secretC}`);
    console.log(`Polynomial degree = ${k - 1}`);
    
} catch (err) {
    console.error("Error:", err.message);
}

console.log("\n" + "=".repeat(50) + "\n");

// Test Case 2: Complex
console.log("=== Test Case 2: Complex ===");
const testCase2 = {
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
};

try {
    const { keys, ...roots } = testCase2;
    const n = keys.n;
    const k = keys.k;
    
    console.log(`n = ${n}, k = ${k}`);
    
    const decodedRoots = [];
    for (let i = 1; i <= n; i++) {
        const root = roots[i];
        const x = i;
        const y = decodeValue(root.value, root.base);
        
        decodedRoots.push({ x, y, originalValue: root.value, base: root.base });
        console.log(`Root ${x}: ${root.value} (base ${root.base}) = ${y}`);
    }
    
    const secretC = solvePolynomial(decodedRoots);
    console.log(`\nSecret coefficient C = ${secretC}`);
    console.log(`Polynomial degree = ${k - 1}`);
    
} catch (err) {
    console.error("Error:", err.message);
}

console.log("\n=== Test Complete ===");
