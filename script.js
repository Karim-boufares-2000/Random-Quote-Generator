const quotes=[ "The only way to do great work is to love what you do.",
    "Strive not to be a success, but rather to be of value.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Do not wait to strike till the iron is hot; but make the iron hot by striking.",
    "The mind is everything. What you think you become.",
    "The best way to predict the future is to create it.",
    "Opportunities don't happen, you create them.",
    "If you want to lift yourself up, lift up someone else.",
    "Fall seven times, stand up eight.",
    "The journey of a thousand miles begins with a single step."];

function generateQuote() {
    const randomIndex =Math.floor(Math.random()*quotes.length);

    const randomQuote = quotes[randomIndex];

    document.getElementById('quoteDisplay').innerHTML=`"${randomQuote}"`;

}

document.addEventListener('DOMContentLoaded' , () =>{

    const button =document.getElementById('newQuoteBtn');
    if (button) {
        button.addEventListener('click',generateQuote);
        
    }
    generateQuote();
});