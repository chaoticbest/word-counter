// DOM elements
const textInput = document.getElementById('textInput');
const wordCount = document.getElementById('wordCount');
const charCount = document.getElementById('charCount');
const charNoSpaceCount = document.getElementById('charNoSpaceCount');
const sentenceCount = document.getElementById('sentenceCount');
const paragraphCount = document.getElementById('paragraphCount');
const readingTime = document.getElementById('readingTime');
const avgWordLength = document.getElementById('avgWordLength');
const longestWord = document.getElementById('longestWord');
const mostCommonWord = document.getElementById('mostCommonWord');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');

// Word counting class
class WordCounter {
    constructor() {
        this.text = '';
        this.words = [];
        this.sentences = [];
        this.paragraphs = [];
    }

    setText(text) {
        this.text = text;
        this.analyze();
    }

    analyze() {
        this.analyzeWords();
        this.analyzeSentences();
        this.analyzeParagraphs();
    }

    analyzeWords() {
        // Split text into words, filtering out empty strings and common punctuation
        this.words = this.text
            .trim()
            .split(/\s+/)
            .filter(word => word.length > 0)
            .map(word => word.replace(/[^\w\s]/g, '').toLowerCase())
            .filter(word => word.length > 0);
    }

    analyzeSentences() {
        // Split text into sentences using multiple delimiters
        this.sentences = this.text
            .split(/[.!?]+/)
            .filter(sentence => sentence.trim().length > 0);
    }

    analyzeParagraphs() {
        // Split text into paragraphs
        this.paragraphs = this.text
            .split(/\n\s*\n/)
            .filter(paragraph => paragraph.trim().length > 0);
    }

    getWordCount() {
        return this.words.length;
    }

    getCharCount() {
        return this.text.length;
    }

    getCharNoSpaceCount() {
        return this.text.replace(/\s/g, '').length;
    }

    getSentenceCount() {
        return this.sentences.length;
    }

    getParagraphCount() {
        return this.paragraphs.length;
    }

    getReadingTime() {
        const wordsPerMinute = 200;
        const minutes = Math.ceil(this.getWordCount() / wordsPerMinute);
        return minutes;
    }

    getAverageWordLength() {
        if (this.words.length === 0) return 0;
        const totalLength = this.words.reduce((sum, word) => sum + word.length, 0);
        return Math.round((totalLength / this.words.length) * 10) / 10;
    }

    getLongestWord() {
        if (this.words.length === 0) return '-';
        return this.words.reduce((longest, current) => 
            current.length > longest.length ? current : longest
        );
    }

    getMostCommonWord() {
        if (this.words.length === 0) return '-';
        
        const wordFrequency = {};
        this.words.forEach(word => {
            wordFrequency[word] = (wordFrequency[word] || 0) + 1;
        });

        let mostCommon = '';
        let maxFrequency = 0;

        for (const [word, frequency] of Object.entries(wordFrequency)) {
            if (frequency > maxFrequency && word.length > 2) { // Filter out very short words
                maxFrequency = frequency;
                mostCommon = word;
            }
        }

        return mostCommon || '-';
    }
}

// Initialize word counter
const wordCounter = new WordCounter();

// Update statistics display
function updateStats() {
    const stats = {
        wordCount: wordCounter.getWordCount(),
        charCount: wordCounter.getCharCount(),
        charNoSpaceCount: wordCounter.getCharNoSpaceCount(),
        sentenceCount: wordCounter.getSentenceCount(),
        paragraphCount: wordCounter.getParagraphCount(),
        readingTime: wordCounter.getReadingTime(),
        avgWordLength: wordCounter.getAverageWordLength(),
        longestWord: wordCounter.getLongestWord(),
        mostCommonWord: wordCounter.getMostCommonWord()
    };

    // Update each stat with animation
    Object.entries(stats).forEach(([key, value]) => {
        const element = document.getElementById(key);
        if (element) {
            const currentValue = element.textContent;
            if (currentValue !== value.toString()) {
                element.textContent = value;
                element.classList.add('updated');
                setTimeout(() => element.classList.remove('updated'), 300);
            }
        }
    });
}

// Handle text input
function handleTextInput() {
    const text = textInput.value;
    wordCounter.setText(text);
    updateStats();
}

// Clear text
function clearText() {
    textInput.value = '';
    wordCounter.setText('');
    updateStats();
    
    // Add success feedback
    clearBtn.classList.add('success');
    setTimeout(() => clearBtn.classList.remove('success'), 2000);
}

// Copy text
async function copyText() {
    try {
        await navigator.clipboard.writeText(textInput.value);
        
        // Add success feedback
        copyBtn.classList.add('success');
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        
        setTimeout(() => {
            copyBtn.classList.remove('success');
            copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
        }, 2000);
    } catch (err) {
        console.error('Failed to copy text: ', err);
        
        // Fallback for older browsers
        textInput.select();
        document.execCommand('copy');
        
        copyBtn.classList.add('success');
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        
        setTimeout(() => {
            copyBtn.classList.remove('success');
            copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
        }, 2000);
    }
}

// Auto-resize textarea
function autoResizeTextarea() {
    textInput.style.height = 'auto';
    textInput.style.height = Math.max(300, textInput.scrollHeight) + 'px';
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Event listeners
textInput.addEventListener('input', debounce(handleTextInput, 100));
textInput.addEventListener('input', autoResizeTextarea);
clearBtn.addEventListener('click', clearText);
copyBtn.addEventListener('click', copyText);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to copy
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        copyText();
    }
    
    // Ctrl/Cmd + K to clear
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearText();
    }
});

// Focus textarea on page load
window.addEventListener('load', () => {
    textInput.focus();
});

// Add some sample text for demonstration
function addSampleText() {
    const sampleText = `Welcome to Word Counter! 

This is a powerful tool that helps you analyze your text in real-time. As you type or paste text here, you'll see instant statistics including word count, character count, sentence count, and more.

The app features:
• Real-time word counting
• Character analysis (with and without spaces)
• Sentence and paragraph counting
• Reading time estimation
• Text analysis (average word length, longest word, most common word)
• Copy and clear functionality
• Beautiful, responsive design

Try typing some text to see the magic happen! You can also use keyboard shortcuts:
• Ctrl/Cmd + Enter to copy text
• Ctrl/Cmd + K to clear text

Happy writing! 📝`;

    textInput.value = sampleText;
    handleTextInput();
}

// Uncomment the line below to add sample text on load
// addSampleText();
