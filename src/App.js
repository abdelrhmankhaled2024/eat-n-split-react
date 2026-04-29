import { useState } from "react";
import FormSplitBill from "./components/FormSplitBill";
import Form from "./components/Form";
import List from "./components/List";

export default function App() {
  const [selectedFriend, setSelectedFriend] = useState(null);

  const [friends, setFriends] = useState([
    {
      id: 118836,
      name: "Clark",
      image: "https://i.pravatar.cc/48?u=118836",
      balance: -7,
    },
    {
      id: 933372,
      name: "Sarah",
      image: "https://i.pravatar.cc/48?u=933372",
      balance: 20,
    },
    {
      id: 499476,
      name: "Anthony",
      image: "https://i.pravatar.cc/48?u=499476",
      balance: 0,
    },
  ]);

  const handleAddFriend = (friend) => {
    const newFriend = {
      ...friend,
      id: crypto.randomUUID(),
      balance: 0,
    };

    setFriends([...friends, newFriend]);
  };

  const handleSelect = (friend) => {
    setSelectedFriend((cur) => (cur?.id === friend.id ? null : friend));
  };

  const handleSplitBill = (friendId, bill, userExpense, whoPaid) => {
    setFriends((friends) =>
      friends.map((friend) => {
        if (friend.id !== friendId) return friend;

        const friendExpense = bill - userExpense;

        let newBalance = friend.balance;

        if (whoPaid === "user") {
          newBalance += friendExpense;
        } else {
          newBalance -= userExpense;
        }

        return {
          ...friend,
          balance: newBalance,
        };
      }),
    );

    setSelectedFriend(null);
  };
  return (
    <div className="app">
      <div className="sidebar">
        <List
          data={friends}
          selectedFriend={selectedFriend}
          onSelect={handleSelect}
        />

        <Form handelSubmit={handleAddFriend} />
      </div>

      {selectedFriend && (
        <FormSplitBill friend={selectedFriend} onSplit={handleSplitBill} />
      )}
    </div>
  );
}
