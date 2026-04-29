import { useState } from "react";

export default function Form({ handelSubmit }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    handelSubmit({
      name,
      image,
    });

    setName("");
    setImage("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-add-friend">
      <label>📝 Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>📷 Image URL</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button className="button">Add</button>
    </form>
  );
}
