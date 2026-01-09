function findLongestWord(words) {
    let longest = words[0];

    for (let i = 1; i < words.length; i++) {
        let str = words[i];

        if (str.length > longest.length) {
            longest = str;
        }
    }

    console.log(longest);
}

// Tests
findLongestWord(['hello', 'world', 'javascript', 'python', 'java']);
findLongestWord(['apple', 'banana', 'cherry', 'date', 'elderberry']);
findLongestWord(['cat', 'dog', 'elephant', 'fox']);
