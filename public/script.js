// Generate Random Quote
async function generateQuote() {
    try {
        const response = await fetch("/api/quote");

        if (!response.ok) {
            throw new Error("Failed to generate quote");
        }

        const data = await response.json();

        document.getElementById("quote").innerText =
            data.quote;

        document.getElementById("author").innerText =
            "- " + data.author;

        loadHistory();

    } catch (error) {
        console.error(error);
        document.getElementById("quote").innerText =
            "Unable to load quote. Please try again.";
    }
}


// Display Quote History
async function loadHistory() {
    try {
        const response = await fetch("/api/history");

        if (!response.ok) {
            throw new Error("Failed to load history");
        }

        const history = await response.json();

        const historyDiv = document.getElementById("history");

        historyDiv.innerHTML = "";

        if (history.length === 0) {
            historyDiv.innerHTML = "<p>No quote history available.</p>";
            return;
        }

        history.forEach(item => {
            const div = document.createElement("div");

            div.className = "history-item";

            const quote = document.createElement("p");
            quote.textContent = item.quote;

            const author = document.createElement("strong");
            author.textContent = "- " + item.author;

            div.appendChild(quote);
            div.appendChild(author);

            historyDiv.appendChild(div);
        });

    } catch (error) {
        console.error(error);
    }
}


// Delete Quote History
async function deleteHistory() {
    try {
        const response = await fetch("/api/history", {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete history");
        }

        document.getElementById("history").innerHTML =
            "<p>Quote history deleted successfully!</p>";

        document.getElementById("quote").innerText =
            "Click the button to generate a quote.";

        document.getElementById("author").innerText = "";

    } catch (error) {
        console.error(error);
        alert("Unable to delete history.");
    }
}


// Load history when page opens
document.addEventListener("DOMContentLoaded", loadHistory);
