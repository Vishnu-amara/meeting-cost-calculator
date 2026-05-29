import { useEffect, useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [minutes, setMinutes] = useState("");
  const [agenda, setAgenda] = useState("");
  const [participants, setParticipants] = useState([]);
  const [recommendation, setRecommendation] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("meetings")) || [];
    setHistory(saved);
  }, []);

  const addPerson = () => {
    if (!name || !cost || !minutes) return;

    const newPerson = {
      name,
      cost: Number(cost),
      minutes: Number(minutes),
    };

    setParticipants([...participants, newPerson]);

    setName("");
    setCost("");
    setMinutes("");
  };

  const removePerson = (index) => {
    const updated = participants.filter((_, i) => i !== index);
    setParticipants(updated);
  };

  const totalCost = participants.reduce((total, person) => {
    return total + (person.cost / 60) * person.minutes;
  }, 0);

  const checkWorth = () => {
    const importantWords = [
      "client",
      "urgent",
      "deadline",
      "bug",
      "issue",
      "release",
      "production",
    ];

    const worth = importantWords.some((word) =>
      agenda.toLowerCase().includes(word)
    );

    setRecommendation(
      worth
        ? "✅ This meeting is worth it"
        : "⚠️ Consider using chat or email instead"
    );
  };

  const saveMeeting = () => {
    const meeting = {
      agenda,
      totalCost,
      participants,
    };

    const updated = [...history, meeting];

    localStorage.setItem("meetings", JSON.stringify(updated));
    setHistory(updated);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>📊 Meeting Cost Calculator</h1>
        <p className="subtitle">Calculate & Optimize Meeting Expenses</p>
      </div>

      <div className="card add-participant-card">
        <h2>👤 Add Participant</h2>
        <div className="input-group">
          <input
            type="text"
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field"
          />
          <span className="input-icon">👤</span>
        </div>

        <div className="input-group">
          <input
            type="number"
            placeholder="Hourly Cost (₹)"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            className="input-field"
          />
          <span className="input-icon">💰</span>
        </div>

        <div className="input-group">
          <input
            type="number"
            placeholder="Meeting Minutes"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            className="input-field"
          />
          <span className="input-icon">⏱️</span>
        </div>

        <button onClick={addPerson} className="btn-primary">
          ➕ Add Person
        </button>
      </div>

      <div className="card participants-card">
        <h2>👥 Participants ({participants.length})</h2>

        {participants.length === 0 ? (
          <p className="empty-state">No participants added yet</p>
        ) : (
          <>
            {participants.map((person, index) => (
              <div key={index} className="person">
                <div className="person-info">
                  <p className="person-name">👤 {person.name}</p>
                  <p className="person-cost">💰 ₹{person.cost}/hr</p>
                  <p className="person-time">⏱️ {person.minutes} min</p>
                  <p className="person-total">
                    📈 ₹{((person.cost / 60) * person.minutes).toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => removePerson(index)}
                  className="btn-remove"
                >
                  ❌
                </button>
              </div>
            ))}
            <div className="total-cost-box">
              <h3>💵 Total Meeting Cost</h3>
              <p className="cost-amount">₹{totalCost.toFixed(2)}</p>
              <p className="cost-per-minute">
                ₹{(totalCost / (participants[0]?.minutes || 1)).toFixed(2)}/min
              </p>
            </div>
          </>
        )}
      </div>

      <div className="card agenda-card">
        <h2>📋 Meeting Agenda</h2>

        <textarea
          rows="4"
          placeholder="Enter Meeting Agenda (Include words like: client, urgent, deadline, bug, issue, release, production)"
          value={agenda}
          onChange={(e) => setAgenda(e.target.value)}
          className="textarea-field"
        />

        <button onClick={checkWorth} className="btn-secondary">
          🔍 Check Meeting Worth
        </button>

        {recommendation && (
          <div
            className={`recommendation ${
              recommendation.includes("✅") ? "worth-it" : "consider"
            }`}
          >
            <p>{recommendation}</p>
          </div>
        )}
      </div>

      <div className="card save-card">
        <button
          onClick={saveMeeting}
          disabled={participants.length === 0}
          className="btn-success"
        >
          💾 Save Meeting
        </button>
      </div>

      <div className="card history-card">
        <h2>📜 Past Meetings ({history.length})</h2>

        {history.length === 0 ? (
          <p className="empty-state">No past meetings saved</p>
        ) : (
          <>
            {history.map((meeting, index) => (
              <div key={index} className="meeting-history">
                <div className="history-header">
                  <span className="meeting-index">#{history.length - index}</span>
                  <span className="meeting-cost">
                    💵 ₹{meeting.totalCost.toFixed(2)}
                  </span>
                </div>
                <p className="history-agenda">📌 {meeting.agenda}</p>
                <p className="history-participants">
                  👥 {meeting.participants.length} participants
                </p>
              </div>
            ))}
            <div className="history-stats">
              <p>
                📊 Average Meeting Cost:{" "}
                <strong>
                  ₹
                  {(
                    history.reduce((sum, m) => sum + m.totalCost, 0) /
                    history.length
                  ).toFixed(2)}
                </strong>
              </p>
              <p>
                🏆 Most Expensive:{" "}
                <strong>
                  ₹
                  {Math.max(...history.map((m) => m.totalCost)).toFixed(2)}
                </strong>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;