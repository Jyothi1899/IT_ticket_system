let tickets = [];

// Load tickets from localStorage when page loads
window.onload = function () {
    let data = localStorage.getItem("tickets");

    if (data) {
        tickets = JSON.parse(data);

        // Fix old tickets without priority (IMPORTANT)
        tickets = tickets.map(t => ({
            ...t,
            priority: t.priority || "Low"
        }));

        displayTickets();
    }
};

function createTicket() {
    let issue = document.getElementById("issue").value;
    let type = document.getElementById("type").value;
    let priority = document.getElementById("priority").value;

    if (issue.trim() === "") {
        alert("Please enter an issue");
        return;
    }

    let assignedTo = assignTeam(type, priority);

    let ticket = {
        issue,
        type,
        priority,
        assignedTo,
        status: "Open"
    };

    tickets.push(ticket);

    saveToLocalStorage();
    displayTickets();

    // Clear input after submit
    document.getElementById("issue").value = "";
}

function assignTeam(type, priority) {
    if (priority === "high") {
        return "Senior IT Team";
    } else if (type === "hardware") {
        return "Hardware Team";
    } else {
        return "Software Team";
    }
}

function updateStatus(index) {
    let current = tickets[index].status;

    if (current === "Open") {
        tickets[index].status = "In Progress";
    } else if (current === "In Progress") {
        tickets[index].status = "Closed";
    }

    saveToLocalStorage();
    displayTickets();
}

function displayTickets() {
    let list = document.getElementById("ticketList");
    list.innerHTML = "";

    tickets.forEach((t, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
        Issue: ${t.issue} |
        Priority: ${t.priority} |
        Assigned: ${t.assignedTo} |
        Status: ${t.status}
        <button onclick="updateStatus(${index})">Update</button>
        `;

        list.appendChild(li);
    });
}

function saveToLocalStorage() {
    localStorage.setItem("tickets", JSON.stringify(tickets));
}