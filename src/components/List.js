import Friend from "./Friend";

export default function List({ data, selectedFriend, onSelect }) {
  return (
    <ul>
      {data.map((friend) => (
        <Friend
          key={friend.id}
          friend={friend}
          isSelected={selectedFriend?.id === friend.id}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}
