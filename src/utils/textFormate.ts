function transformString(input: any): string {
  // Check if input is a string
  if (typeof input !== "string") {
    return input; // Return input unchanged if not a string
  }

  // Split the input string by underscores
  let words: string[] = input.split("_");

  // Capitalize the first letter of each word and join with spaces
  let transformedWords: string[] = words.map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
  );

  // Join the words into a single string with spaces
  let transformedStr: string = transformedWords.join(" ");

  return transformedStr;
}

export { transformString };
