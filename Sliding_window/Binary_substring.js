var hasAllCodes = function (s, k) {
  const needed = 1 << k; // 2^k. Because each binary position doubles possibilities.
  const seen = new Set(); //A Set is like a magic basket. Stores values. Never stores duplicates

  for (let i = 0; i <= s.length - k; i++) {
    // We stop at s.length - k. Because if the string has 5 letters and k = 3. If we go further, we don’t have enough letters left.So "s.length - k" prevents going out of bounds
    // Sliding Window part
    const substring = s.substring(i, i + k); //Extracts every substring of length k. The Set removes duplicates.
    seen.add(substring);

    // Early exit optimization
    if (seen.size === needed) {
      //“If we have ALL possible combinations, stop and say TRUE.”
      return true;
    }
  }

  return false;
};

// 🧠 Why This Is Called “Sliding Window + Set”
// 🪟 Sliding Window

// We move across the string one step at a time.

// 🧺 Set

// We store unique combinations.



// 🏁 Final Super Simple Summary

// Figure out how many binary codes should exist (2^k)

// Slide across the string

// Collect each k-length piece

// Store unique ones

// If we collected all → return true

// If not → return false