const candidates = [
      { id: 1, name: "Candidate A", votes: 0 },
      { id: 2, name: "Candidate B", votes: 0 },
      { id: 3, name: "Candidate C", votes: 0 },
    ];

    // Load votes from localStorage or initialize
    function loadVotes() {
      try {
        const savedVotes = localStorage.getItem('votes');
        if (savedVotes) {
          const votes = JSON.parse(savedVotes);
          candidates.forEach(c => {
            if (votes[c.id]) c.votes = votes[c.id];
          });
        }
      } catch (err) {
        console.error("Error loading votes:", err);
      }
    }

    // Save votes to localStorage
    function saveVotes() {
      const votes = {};
      candidates.forEach(c => votes[c.id] = c.votes);
      localStorage.setItem('votes', JSON.stringify(votes));
    }

    // Check if user voted (using sessionStorage)
    function hasVoted() {
      return sessionStorage.getItem('voted') === 'true';
    }

    // Render candidates and buttons
    function renderCandidates() {
      const container = document.getElementById('candidates');
      container.innerHTML = '';

      candidates.forEach(candidate => {
        const div = document.createElement('div');
        div.className = 'candidate';
        div.innerHTML = `
          <strong>${candidate.name}</strong> - Votes: ${candidate.votes} 
          <button ${hasVoted() ? 'disabled' : ''} onclick="vote(${candidate.id})">Vote</button>
        `;
        container.appendChild(div);
      });
    }

    // Vote function
    function vote(id) {
      if (hasVoted()) {
        alert("You already voted!");
        return;
      }
      const candidate = candidates.find(c => c.id === id);
      if (candidate) {
        candidate.votes++;
        saveVotes();
        sessionStorage.setItem('voted', 'true');
        alert(`Thanks for voting for ${candidate.name}!`);
        renderCandidates();
        showResults();
      }
    }

    // Show results
    function showResults() {
      const totalVotes = candidates.reduce((acc, c) => acc + c.votes, 0);
      const resultDiv = document.getElementById('result');
      if (totalVotes === 0) {
        resultDiv.textContent = "No votes yet.";
        return;
      }
      let resultHTML = '<h3>Results:</h3><ul>';
      candidates.forEach(c => {
        const percent = ((c.votes / totalVotes) * 100).toFixed(2);
        resultHTML += `<li>${c.name}: ${c.votes} votes (${percent}%)</li>`;
      });
      resultHTML += '</ul>';
      resultDiv.innerHTML = resultHTML;
    }

    // Developer-only: Reset votes
    function resetVotes() {
      localStorage.removeItem('votes');
      sessionStorage.removeItem('voted');
      candidates.forEach(c => c.votes = 0);
      renderCandidates();
      showResults();
      console.log("Votes reset successfully (dev-only)");
    }

    window.resetVotes = resetVotes;

    // Initialize
    loadVotes();
    renderCandidates();
    showResults();
