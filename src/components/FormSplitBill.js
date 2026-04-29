import { useState } from "react";

export default function FormSplitBill({ friend, onSplit }) {
  const [bill, setBill] = useState("");
  const [userExpense, setUserExpense] = useState("");
  const [whoPaid, setWhoPaid] = useState("user");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!bill || !userExpense) return;

    const billNum = Number(bill);
    const userExp = Number(userExpense);

    onSplit(friend.id, billNum, userExp, whoPaid);
  };

  const friendExpense = bill ? bill - userExpense : 0;

  return (
    <form onSubmit={handleSubmit} className="form-split-bill">
      <h2>Split a bill with {friend.name}</h2>

      <label>💲 Bill</label>
      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
      />

      <label>🙍 Your Expense</label>
      <input
        type="number"
        value={userExpense}
        onChange={(e) => setUserExpense(e.target.value)}
      />

      <label>🙍🏼 {friend.name} Expense</label>
      <input type="number" value={friendExpense} disabled />

      <label>❓ Who is paying</label>
      <select value={whoPaid} onChange={(e) => setWhoPaid(e.target.value)}>
        <option value="user">You</option>
        <option value="friend">{friend.name}</option>
      </select>

      <button className="button">Split Bill</button>
    </form>
  );
}
